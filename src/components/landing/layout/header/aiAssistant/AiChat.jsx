import { useMutation } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import i18next from "i18next";
import { sendMessageToAi } from "../../../../../services/ai";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getItem } from "../../../../../hooks/local-storage";
import { Mic, Send, Trash, X, Cpu } from "react-feather";
import { useSelector } from "react-redux";
import { useActions } from "../../../../../hooks/aiActions/useActions";
import {
  createLiveSession,
  updateLiveContext,
} from "../../../../../services/ai/Live";
import {
  handleGoBack,
  handleNavigate,
  handleSearchCourses,
  handleSearchNews,
} from "./AiActions";

const runAiAction = async ({
  name,
  args,
  token,
  navigate,
  executeAction,
  handleGoBackAction,
  authRequiredActions,
  validCourseIdsRef,
  validNewsIdsRef,
}) => {
  try {
    if (authRequiredActions.includes(name) && !token) {
      throw new Error(i18next.t("aiChat.loginFirst"));
    }

    let result;

    if (name === "goBack") {
      result = handleGoBackAction();
    } else if (name === "navigateToPage") {
      if (
        args.page === "/courses" &&
        args.courseId &&
        !validCourseIdsRef.current.has(String(args.courseId))
      ) {
        throw new Error(
          "Invalid course ID. This ID was not found in actual search results. You must call searchCourses again, find the intended course, and retry navigation using its exact returned ID. Do not ask the user for permission.",
        );
      }

      if (
        args.page === "/news" &&
        args.newsId &&
        !validNewsIdsRef.current.has(String(args.newsId))
      ) {
        throw new Error(
          "Invalid news ID. This ID was not found in actual search results. You must call searchNews again, find the intended article, and retry navigation using its exact returned ID. Do not ask the user for permission.",
        );
      }

      result = handleNavigate(args, navigate, token);
    } else {
      result = await executeAction(name, args);
    }

    const success =
      result !== false &&
      !(result && typeof result === "object" && result.success === false);

    return {
      success,
      result,
      message:
        result?.message ||
        (success ? "َAction completed successfully" : "Action failed"),
    };
  } catch (error) {
    console.log("AI action error:", error);

    return {
      success: false,
      result: { error: error.message },
      message: error.message || "Action failed",
    };
  }
};

const AiChat = ({ navHistoryRef }) => {
  const { t, i18n } = useTranslation();
  const token = getItem("token");
  const location = useLocation();

  const currentPage = location.pathname;

  const [message, setMessage] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [messageHistory, setMessageHistory] = useState(() => {
    return JSON.parse(localStorage.getItem("chatWithAiHistory") || "[]");
  });

  const [isVoiceChat, setIsVoiceChat] = useState(false);

  const scrollDownRef = useRef(null);
  const wsRef = useRef(null);
  const micStreamRef = useRef(null);
  const audioContextRef = useRef(null);
  const workletRef = useRef(null);
  const nextPlayTimeRef = useRef(null);
  const audioSourcesRef = useRef(new Set());
  const assistanceTranscriptRef = useRef("");
  const sessionInitializedRef = useRef(false);
  const contextRequestIdRef = useRef(0);
  const validCourseIdsRef = useRef(new Set());
  const validNewsIdsRef = useRef(new Set());
  const processedToolCallsRef = useRef(new Map());

  const navigate = useNavigate();

  const { registerAction, executeAction } = useActions();

  const currentPageData = useSelector((state) => state.currentSlice);

  const userInfo = useSelector((state) => state.profileInfo?.userInfo);

  const userProfileInfo = useMemo(() => {
    if (!token) return;

    return {
      firstName: userInfo?.fName,
      lastName: userInfo?.lName,
      userName: userInfo?.userName,
      userAbout: userInfo?.userAbout,
      twoStepVerificationStatus: userInfo?.twoStepAuth,
      receiveMessageEventStatus: userInfo?.receiveMessageEvent,
      gender: userInfo?.gender ? "Male" : "Female",
      insertDate: userInfo?.insertDate,
      profileCompletionPercentage: userInfo?.profileCompletionPercentage,
    };
  }, [userInfo, token]);

  useEffect(() => {
    scrollDownRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messageHistory, isOpen]);

  useEffect(() => {
    return registerAction("searchCourses", async (args) => {
      const courses = await handleSearchCourses(args);

      courses.forEach((course) => {
        validCourseIdsRef.current.add(String(course.id));
      });

      return courses;
    });
  }, [registerAction]);

  useEffect(() => {
    return registerAction("searchNews", async (args) => {
      const news = await handleSearchNews(args);

      news.forEach((news) => {
        validNewsIdsRef.current.add(String(news.id));
      });

      return news;
    });
  }, [registerAction]);

  const handleGoBackAction = () => handleGoBack(navHistoryRef, navigate);

  useEffect(() => {
    return registerAction("goBack", handleGoBackAction);
  }, [registerAction, navigate, navHistoryRef]);

  const authRequiredActions = [
    "courseReserve",
    "courseLike",
    "courseDislike",
    "courseFavorite",
    "newsLike",
    "newsDislike",
    "newsFavorite",
    "eventRegister",
  ];

  const executeToolCallOnce = async (callId, actionParams) => {
    const existingCall = processedToolCallsRef.current.get(callId);

    if (existingCall) {
      return existingCall;
    }

    const executionPromise = runAiAction(actionParams);

    if (processedToolCallsRef.current.size > 200) {
      const oldestKey = processedToolCallsRef.keys().next().value;

      processedToolCallsRef.current.delete(oldestKey)
    }

    return executionPromise
  };

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: ({
      messageHistory,
      toolResult,
      currentPage,
      currentPageData,
      userProfileInfo,
    }) =>
      sendMessageToAi(
        messageHistory,
        toolResult,
        currentPage,
        currentPageData,
        userProfileInfo,
      ),
    onSuccess: async (response, variables) => {
      if (response.type === "action") {
        const { name, arguments: rwaArgs } = response.toolCall.function;

        const toolCallId = response?.toolCall.id;
        const assistantMessage = response?.assistantMessage;

        let success = false;
        let result = null;

        try {
          const args = JSON.parse(rwaArgs);

          const actionResult = await executeToolCallOnce(toolCallId, {
            name,
            args,
            token,
            navigate,
            executeAction,
            handleGoBackAction,
            authRequiredActions,
            validCourseIdsRef,
            validNewsIdsRef,
          });

          success = actionResult.success;
          result = actionResult.result;
        } catch (error) {
          console.log("انجام عملیت با شکست مواجه شد:", error);
        }

        setMessageHistory((prev) => {
          const lastMessage = prev[prev.length - 1];

          if (lastMessage.content === "درحال انجام درخواست شما") {
            return prev;
          }

          return [
            ...prev,
            {
              role: "assistant",
              content: "درحال انجام درخواست شما",
            },
          ];
        });

        mutate({
          messageHistory: variables.messageHistory,
          toolResult: {
            assistantMessage,
            toolCallId,
            success,
            result,
          },
          currentPage: variables.currentPage,
          currentPageData: variables.currentPageData,
          userProfileInfo: variables.userProfileInfo,
        });

        return;
      }

      const reply = response.assistantMessage?.content;

      if (variables.toolResult) {
        setMessageHistory((prev) => [
          ...prev.slice(0, -1),
          {
            role: "assistant",
            content: reply,
          },
        ]);

        return;
      }

      setMessageHistory((prev) => [
        ...prev,
        {
          role: "assistant",
          content: reply,
        },
      ]);
    },
  });

  useEffect(() => {
    localStorage.setItem("chatWithAiHistory", JSON.stringify(messageHistory));
  }, [messageHistory]);

  const handleChat = () => {
    if (!message.trim() || isPending) return;

    const userMessage = {
      role: "user",
      content: message.trim(),
    };

    const updateHistory = [...messageHistory, userMessage];

    setMessageHistory(updateHistory);

    mutate({
      messageHistory: updateHistory,
      currentPage: currentPage,
      currentPageData: currentPageData,
      userProfileInfo: userProfileInfo,
    });
    setMessage("");
  };

  const handleDeleteHistory = () => {
    setMessageHistory([]);
    localStorage.removeItem("chatWithAiHistory");
  };

  // voice chat
  const liveSession = useMutation({
    mutationFn: createLiveSession,
  });

  // update data for voice assistant
  const updateContext = useMutation({
    mutationFn: updateLiveContext,
  });

  useEffect(() => {
    if (
      !isVoiceChat ||
      !wsRef.current ||
      wsRef.current?.readyState !== WebSocket.OPEN
    )
      return;

    const requestId = ++contextRequestIdRef.current;

    updateContext
      .mutateAsync({
        currentPage,
        currentPageData,
        userProfileInfo,
        isAuthenticated: !!token,
      })
      .then((data) => {
        if (
          wsRef.current?.readyState !== WebSocket.OPEN ||
          requestId !== contextRequestIdRef.current
        )
          return;
        wsRef.current.send(
          JSON.stringify({
            type: "session.update",
            session: {
              type: "realtime",
              instructions: data.instructions,
            },
          }),
        );
      })
      .catch((error) => {
        console.error("Failed to update Live context:", error);
      });
  }, [isVoiceChat, currentPage, currentPageData, userProfileInfo, token]);

  // user voice
  const startMicrophone = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });

      micStreamRef.current = stream;

      const audioContext = new AudioContext({
        sampleRate: 24000,
      });
      console.log("Audio sample rate:", audioContext.sampleRate);

      audioContextRef.current = audioContext;

      await audioContext.audioWorklet.addModule("/audio-processor.js");

      const source = audioContext.createMediaStreamSource(stream);

      const worklet = new AudioWorkletNode(audioContext, "audio-processor");

      workletRef.current = worklet;

      worklet.port.onmessage = (event) => {
        const ws = wsRef.current;
        if (!ws || ws.readyState !== WebSocket.OPEN) return;

        const pcm16 = new Int16Array(event.data);

        const bytes = new Uint8Array(pcm16.buffer);
        let binary = "";

        for (let index = 0; index < bytes.length; index++) {
          binary += String.fromCharCode(bytes[index]);
        }

        const base64Audio = btoa(binary);

        ws.send(
          JSON.stringify({
            type: "input_audio_buffer.append",
            audio: base64Audio,
          }),
        );
      };

      const gain = audioContext.createGain();
      gain.gain.value = 0;

      source.connect(worklet);
      worklet.connect(gain);
      gain.connect(audioContext.destination);

      await audioContext.resume();

      console.log("Microphone started");
    } catch (error) {
      console.error("Microphone error", error);
    }
  };

  // AI voice
  const playAssistantAudio = (base64Audio) => {
    const audioContext = audioContextRef.current;

    if (!audioContext) return;

    const binary = atob(base64Audio);
    const bytes = new Uint8Array(binary.length);

    for (let index = 0; index < binary.length; index++) {
      bytes[index] = binary.charCodeAt(index);
    }

    const pcm16 = new DataView(bytes.buffer);
    const audioBuffer = audioContext.createBuffer(1, bytes.length / 2, 24000);

    const channelData = audioBuffer.getChannelData(0);

    for (let index = 0; index < channelData.length; index++) {
      channelData[index] = pcm16.getInt16(index * 2, true) / 32768;
    }

    const source = audioContext.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(audioContext.destination);

    audioSourcesRef.current.add(source);

    source.onended = () => {
      audioSourcesRef.current.delete(source);
    };

    const startAt = Math.max(audioContext.currentTime, nextPlayTimeRef.current);

    source.start(startAt);

    nextPlayTimeRef.current = startAt + audioBuffer.duration;
  };

  const stopAudioPlayback = () => {
    audioSourcesRef.current.forEach((source) => {
      source.stop();
    });

    audioSourcesRef.current.clear();
    nextPlayTimeRef.current = 0;
  };

  // start voice btn
  const handleStartVoiceChat = async () => {
    try {
      const session = await liveSession.mutateAsync({
        messageHistory,
        currentPage,
        currentPageData,
        userProfileInfo,
      });

      sessionInitializedRef.current = false;
      contextRequestIdRef.current++;

      const ws = new WebSocket(
        `${session.url}?client_secret=${session.client_secret.value}`,
      );
      wsRef.current = ws;

      ws.onopen = () => {
        console.log("WebSocket connected");

        setIsVoiceChat(true);

        ws.send(
          JSON.stringify({
            type: "session.update",

            session: {
              type: "realtime",
              instructions: session.voiceContext.instructions,
              tools: session.voiceContext.tools,
              tool_choice: "auto",
              parallel_tool_calls: false,
              audio: {
                input: {
                  format: {
                    type: "audio/pcm",
                    rate: 24000,
                  },
                  transcription: {
                    model: "whisper-1",
                  },
                  turn_detection: {
                    type: "server_vad",
                    threshold: 0.8,
                    prefix_padding_ms: 500,
                    silence_duration_ms: 1200,
                    interrupt_response: true,
                  },
                },
                output: {
                  format: {
                    type: "audio/pcm",
                    rate: 24000,
                  },
                  voice: "alloy",
                },
              },
            },
          }),
        );
      };

      ws.onmessage = async (event) => {
        const data = JSON.parse(event.data);

        if (data.type === "response.function_call_arguments.done") {
          let success = false;
          let result = null;
          let message = "";

          try {
            const args = JSON.parse(data.arguments);

            const actionResult = await executeToolCallOnce(data.call_id, {
              name: data.name,
              args,
              token,
              navigate,
              executeAction,
              handleGoBackAction,
              authRequiredActions,
              validCourseIdsRef,
              validNewsIdsRef,
            });

            success = actionResult.success;
            result = actionResult.result;
            message = actionResult.message;
          } catch (error) {
            console.error("Voice action error:", error);
          }

          ws.send(
            JSON.stringify({
              type: "conversation.item.create",
              item: {
                type: "function_call_output",
                call_id: data.call_id,
                output: JSON.stringify({ success, message, result }),
              },
            }),
          );

          ws.send(JSON.stringify({ type: "response.create" }));

          return;
        }

        // console.log("Live event:", data);

        if (data.type === "session.updated") {
          if (sessionInitializedRef.current) return;

          sessionInitializedRef.current = true;

          const history = session.voiceContext.messageHistory || [];

          history
            .filter(
              (item) =>
                ["user", "assistant"].includes(item.role) &&
                typeof item.content === "string" &&
                item.content !== "درحال انجام درخواست شما",
            )
            .forEach((item) => {
              ws.send(
                JSON.stringify({
                  type: "conversation.item.create",
                  item: {
                    type: "message",
                    role: item.role,
                    content: [
                      {
                        type:
                          item.role === "user" ? "input_text" : "output_text",
                        text: item.content,
                      },
                    ],
                  },
                }),
              );
            });

          startMicrophone();
        }

        if (data.type === "input_audio_buffer.speech_started") {
          console.log("Audio chunk received:", performance.now());
          stopAudioPlayback();
        }

        if (data.type === "response.created") {
          assistanceTranscriptRef.current = "";
        }

        if (data.type === "response.output_audio.delta") {
          playAssistantAudio(data.delta);
        }

        if (
          data.type === "conversation.item.input_audio_transcription.completed"
        ) {
          const userMessage = {
            role: "user",
            content: data.transcript,
          };
          setMessageHistory((prev) => [...prev, userMessage]);
        }

        if (data.type === "response.output_audio_transcript.delta") {
          assistanceTranscriptRef.current += data.delta;
        }

        if (data.type === "response.output_audio_transcript.done") {
          const assistanceFullResponse = assistanceTranscriptRef.current.trim();

          if (assistanceFullResponse) {
            const assistantMessage = {
              role: "assistant",
              content: assistanceFullResponse,
            };
            setMessageHistory((prev) => [...prev, assistantMessage]);
          }

          assistanceTranscriptRef.current = "";
        }
      };

      ws.onerror = (error) => {
        console.log("WebSocket error:", error);
      };

      ws.onclose = () => {
        console.log("WebSocket disconnected");

        stopAudioPlayback();
        stopMicrophone();

        wsRef.current = null;
        setIsVoiceChat(false);
        sessionInitializedRef.current = false;
        contextRequestIdRef.current++;
      };
    } catch (error) {
      console.log("Live session error:", error);
    }
  };

  // stop voice chat
  const stopMicrophone = () => {
    micStreamRef.current?.getTracks().forEach((track) => {
      track.stop();
    });

    micStreamRef.current = null;

    workletRef.current?.disconnect();
    workletRef.current = null;

    audioContextRef.current?.close();
    audioContextRef.current = null;
  };

  const handleStopVoiceChat = () => {
    stopAudioPlayback();
    stopMicrophone();

    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
    setIsVoiceChat(false);

    nextPlayTimeRef.current = 0;
  };
  const handleClose = () => {
    if (isVoiceChat) handleStopVoiceChat();
    setIsOpen(false);
  };
  if (!isOpen) {
    return (
      <button
        title={t("aiChat.openChat")}
        className={`fixed left-5 z-50 p-3 rounded-full bg-blue-500 text-white cursor-pointer shadow-lg ${location.pathname.startsWith("/panel") ? "bottom-20 lg:bottom-5" : "bottom-5"}`}
        onClick={() => setIsOpen(true)}
      >
        <Cpu size={22} />
      </button>
    );
  }
  return (
    <div
      className="bg-[#e0e0e0] rounded-2xl fixed top-3 left-3 lg:top-5 lg:left-5 z-[60] h-[min(30rem,calc(100dvh-1.5rem))] overflow-y-auto shadow-lg w-[min(25rem,calc(100vw-1.5rem))]"
      dir={i18n.dir()}
    >
      <p className="flex items-center justify-between gap-1 sticky top-0 bg-[#fefdffac] w-full p-2 rounded-b-2xl">
        <button
          title={t("aiChat.clearHistory")}
          disabled={messageHistory.length === 0 || isPending}
          className="
            cursor-pointer py-1 px-3
            border-2 border-(--color-danger) 
            bg-[#e0e0e0b0] hover:bg-(--color-danger) 
            transition-colors rounded-2xl hover:shadow
            text-(--color-danger) hover:text-white
            text-[15px] flex justify-between items-center gap-1
          "
          onClick={handleDeleteHistory}
        >
          {t("aiChat.clearHistory")}
          <Trash size={18} />
        </button>

        <button
          className="
          cursor-pointer py-1 px-3
          border-2 border-(--color-danger) 
          bg-[#e0e0e0b0] hover:bg-(--color-danger) 
          transition-colors rounded-2xl hover:shadow
          text-(--color-danger) hover:text-white
          text-[15px] flex justify-between items-center gap-1
        "
          onClick={handleClose}
        >
          {t("aiChat.close")}
          <X size={18} />
        </button>
      </p>
      {isError ? (
        <p>{error?.message}</p>
      ) : (
        <div className="flex flex-col gap-3 m-3 min-h-87">
          {messageHistory?.map((item, index) => (
            <p
              className={`
                ${
                  item?.role === "user"
                    ? "self-end text-start bg-(--color-primary)"
                    : "self-start text-start bg-(--color-body2)"
                } 
                max-w-60 min-w-60 p-3 rounded-2xl text-white
                shadow flex flex-col
              `}
              key={index}
            >
              <strong className="">
                {item?.role === "user" ? t("aiChat.you") : t("aiChat.assistantName")}
              </strong>
              {item?.content === "درحال انجام درخواست شما" ? t("aiChat.working") : item?.content}
            </p>
          ))}
        </div>
      )}

      <div className="flex items-start gap-1 sticky bottom-0 bg-[#fefdffac] w-full p-2 rounded-t-2xl">
        <textarea
          className="p-2 bg-[#ccc] flex-1 min-w-0 max-h-10 min-h-10 focus:max-h-30 focus:min-h-30 resize-none rounded-2xl transition-all"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t("aiChat.placeholder")}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              handleChat();
            }
          }}
        />

        <div className="shrink-0 flex text-white">
          <button
            title={
              isVoiceChat
                ? t("aiChat.stopVoice")
                : !message.trim()
                  ? t("aiChat.startVoice")
                  : t("aiChat.send")
            }
            disabled={isPending || liveSession?.isPending}
            className="
              p-2.5 rounded-full
              bg-blue-500 disabled:bg-blue-900 
              cursor-pointer disabled:cursor-not-allowed
            "
            onClick={
              isVoiceChat
                ? handleStopVoiceChat
                : !message.trim()
                  ? handleStartVoiceChat
                  : handleChat
            }
          >
            {isPending || liveSession?.isPending ? (
              <div className="border-b-2 border-white animate-spin w-5 h-5 rounded-full"></div>
            ) : isVoiceChat ? (
              <X size={22} />
            ) : !message.trim() ? (
              <Mic size={22} />
            ) : (
              <Send size={22} />
            )}
          </button>
        </div>
      </div>
      <div ref={scrollDownRef}></div>
    </div>
  );
};

export { AiChat };