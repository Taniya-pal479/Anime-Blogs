import { AiFillPlusCircle } from "react-icons/ai";


function  Profile(){
    return(
     
        <div className="profileDiv">
            
            <div  > 
                <img className="proImgDiv" src="https://media.craiyon.com/2025-07-19/umO9xNDXSpyB5H5v4OzGcw.webp"/>
                 
                 <label htmlFor="fileInput">
                   <AiFillPlusCircle className="plus" />
                 </label>

            <input id="fileInput" type="file" style={{ display: "none" }} />
            </div>
            <input className="proinput" type="text" placeholder="Update Name"/>
            <input  className="proinput" type="password" placeholder="old password"/>
            <input   className="proinput" type="password"  placeholder="new password"/>
            <button className="submit">submit</button>
        
        </div>
        
    )
}
export default Profile