import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { get,BaseUrl } from "../../services/Endpoint"

function  Post(){

    const {id} = useParams()
    const [singlePost,setSinglePost]=useState({})
    
   
    useEffect(()=>{
        SinglePost(id)
    },[])
          
      const SinglePost=async (id)=>
       {
        try{
            const res= await get(`/public/single/${id}`)
            const data=res.data
              setSinglePost(data.posts)
           

        }catch(error)
        {
            console.log(error)
        }
       }


    return(
        <div className="post"> 
        <div className="postContainer">
          
         <img src={`${BaseUrl}/images/${singlePost.image}`}/>
         <article>
          <h2>{singlePost.title}</h2>
          <p>{singlePost.subTitle}</p>
         </article>
        </div>
        <div className="postContain">
         {singlePost.content}
        </div>
        <div className="commentbox">

         
        <h2>Leave a Comment</h2>
        <p>comment</p>
        <input type="text" placeholder="Write here"></input>
         <button className="loginBtn">Submit</button>
        < hr className="red-line-hr"/>
        
        </div>
        {(singlePost.comments || []).map((comment)=>{
           return (<div key={comment._id} className="comment">
            <img src={`${BaseUrl}/images/${comment.image}`}></img>
            <div className="comContent"  >
            <p className="commentline">{comment.userId.firstname}</p>
            <p className="line">{comment.comment}</p>
            </div>
            
        </div>)
        })}
         

        </div>
    )
}
export default Post