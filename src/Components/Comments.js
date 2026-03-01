
const commentsData = [
    {
        name: 'Pravin Kodape',
        text: "lorem ipsum dolor sit amet, consectetur adipiscing elit",
        replies: [
            {
                name: 'Pravin Kodape',
                text: "lorem ipsum dolor sit amet, consectetur adipiscing elit",
                replies: []
            },
            {
                name: 'Pravin Kodape',
                text: "lorem ipsum dolor sit amet, consectetur adipiscing elit",
                replies: []
            },
            {
                name: 'Pravin Kodape',
                text: "lorem ipsum dolor sit amet, consectetur adipiscing elit",
                replies: [
                    {
                        name: 'Pravin Kodape',
                        text: "lorem ipsum dolor sit amet, consectetur adipiscing elit",
                        replies: [
                            {
                                name: 'Pravin Kodape',
                                text: "lorem ipsum dolor sit amet, consectetur adipiscing elit",
                                replies: []
                            },
                            {
                                name: 'Pravin Kodape',
                                text: "lorem ipsum dolor sit amet, consectetur adipiscing elit",
                                replies: []
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        name: 'Pravin Kodape',
        text: "lorem ipsum dolor sit amet, consectetur adipiscing elit",
        replies: []
    },
    {
        name: 'Pravin Kodape',
        text: "lorem ipsum dolor sit amet, consectetur adipiscing elit",
        replies: []
    },
    {
        name: 'Pravin Kodape',
        text: "lorem ipsum dolor sit amet, consectetur adipiscing elit",
        replies: []
    },{
        name: 'Pravin Kodape',
        text: "lorem ipsum dolor sit amet, consectetur adipiscing elit",
        replies: []
    }
]

const SingleComment =({data})=>{
    const {name , text , replies} = data;
    return <div className="flex shadow-sm bg-gray-100 rounded-sm my-2 p-2">
        <img className="px-1  w-7 h-5 my-3 mr-3 hover:cursor-pointer" alt="Ytd" src="https://cdn-icons-png.flaticon.com/512/1144/1144760.png" />
        <div className=" mt-2">
            <p className=" font-bold">{name}</p>
            <p>{text}</p>
        </div>
    </div>
}

const CommentsList =({commentsData})=>{
    return commentsData.map((comment , index)=>{
                    return <div>
                              <SingleComment key={index} data={comment}/>

                           <div className=" pl-5 border border-l-black ml-5">
                              <CommentsList commentsData={comment.replies}/>
                           </div>

                          </div>
})
}



const comments = () => {

return (
<div className="m-5 p-2">
<h1 className="text-2xl font-bold">Comments: </h1>
<CommentsList commentsData={commentsData}/>
</div>
);

};
export default comments;