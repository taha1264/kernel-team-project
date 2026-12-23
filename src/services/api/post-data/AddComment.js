import instance from "../../interceptor";

export const addNewsComment = (data) => instance.post("/News/CreateNewsComment", data);

export const addNewsReply = (data) => instance.post("/News/CreateNewsReplyComment", data);

export const addCourseComment = (formData) => instance.post("/Course/AddCommentCourse", formData);

export const addCourseReply = (formData) => instance.post("/Course/AddReplyCourseComment", formData);