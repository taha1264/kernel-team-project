import { Loading } from "../../common/loading/Loading"
import { useParams } from 'react-router-dom'
import NewsDetailComments from './comments/NewsDetailComments'
import NewsDetailContent from './content/NewsDetailContent'
import NewsDetailHeader from './header/NewsDetailHeader'
import { useQuery } from '@tanstack/react-query'
import { getNewsDetailPage } from '../../../services/api/get-data/GetNews'
import { Fragment, useEffect } from 'react'
import toast from 'react-hot-toast'
import { useTranslation } from "react-i18next"

const NewsDetail = () => {

    const { t } = useTranslation()

    const {id}= useParams()

    const params = {
        Id: id ? id : undefined,
    }
    const {data , isPending , isError} = useQuery({
        queryKey:["newsList" , params ],
        queryFn: () => getNewsDetailPage(params),
    })

    useEffect(() => {
        if (isError) return toast.error(t("comments.genericError"))
    }, [isError , t])
    

return (
    <div className='max-w-6xl mx-auto px-4 py-8 flex flex-col gap-10 '>
        
        {isPending ?
        <Loading /> :
        <Fragment>
            {/* header */}
            <NewsDetailHeader newsData={data?.detailsNewsDto}/>

            {/* content  */}
            <NewsDetailContent newsData={data?.detailsNewsDto}/>

            {/* comment */}
            <NewsDetailComments newsData={data?.detailsNewsDto}/>
        </Fragment>
        
        } 
    </div>
)
}

export  {NewsDetail}