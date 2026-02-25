function AddPost(){
    return(
        <div className="addPostCon">

            <div className="postDoc">

                <h2>Add Blog</h2>
                <div className="imgInput">
                   
                <label  htmlFor="imginput">Upload Image</label>
                <div className="selectbox"> 
                 <select name="select"  
                 > 
                          
                        <option>png</option>
                        <option>jpeg</option>
                </select>
                <input id="imginput" type="file" name="img"></input>
                </div>
                </div>
                <div className="titleInput">
                <label htmlFor="titleinput">Title</label>
                <input id="titleinput" type="text" name="title"></input>
                </div>
                <div className="DesInput">
                <label htmlFor="desinput">Description</label>
                <textarea id="desinput" type="text" name="des"></textarea>
                <button className="submit">Submit Post</button>
                </div>

            </div>
        
        </div>
    )
}
export default AddPost