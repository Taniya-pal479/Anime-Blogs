import { useNavigate } from "react-router-dom"



function AllPost(){

      const navigate=useNavigate()

   const handleClick=()=>{
     
    navigate('/post/4375876')
   }
    return(
        <div className="allpost"> 
         
             
            <div className="postCard">
                <img src="https://images.unsplash.com/photo-1528360983277-13d401cdc186?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YW5pbWUlMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww"  />
                <h3>Post Tite</h3>
                <button onClick={handleClick}>ReadMore</button>
            </div>
             <div className="postCard">
                <img src="https://images.unsplash.com/photo-1528360983277-13d401cdc186?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YW5pbWUlMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww"  />
                <h3>Post Tite</h3>
                <button onClick={handleClick}>ReadMore</button>
            </div>
             <div className="postCard">
                <img src="https://images.unsplash.com/photo-1528360983277-13d401cdc186?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YW5pbWUlMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww"  />
                <h3>Post Tite</h3>
                <button onClick={handleClick}>ReadMore</button>
            </div>
             <div className="postCard">
                <img src="https://images.unsplash.com/photo-1528360983277-13d401cdc186?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YW5pbWUlMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww"  />
                <h3>Post Tite</h3>
                <button onClick={handleClick}>ReadMore</button>
            </div>
            

        
        </div>
    )
}
export default AllPost