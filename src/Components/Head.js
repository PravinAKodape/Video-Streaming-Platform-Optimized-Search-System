import { useDispatch  , useSelector} from "react-redux";
import { toggleMenu } from "../Utils/appSlice";
import { useState , useEffect } from "react";
import { Youtube_search_api } from "../Utils/constant";
import { cacheSearch } from "../Utils/searchSlice";

const Head = () => {

    const [searchQuery , SetSearchQuery] =useState();
    const [suggestion , SetSuggestion] =useState(null);
    const [show , SetShow] =useState(false);

    const dispatch = useDispatch();

    const searchPresent = useSelector(store => store.search)

    const toggleHandle =() => {
       dispatch(toggleMenu());
    };

    useEffect(() => {
      //Api call after every key press
      //but if difference b/w two api call is less than 200ms 
      //then decline the api call
      
         const Selected = searchPresent.filter((value)=>{ return value[searchQuery] === searchQuery})
         const timer = setTimeout(()=>{

          if(Selected.length > 0 ){SetSuggestion(Selected)}else{
          getSearchSuggestions()}}, 200);
      

      return ()=> { clearTimeout(timer)}

    } , [searchQuery]);

    const getSearchSuggestions = async() => {
      const data = await fetch(Youtube_search_api + searchQuery);
      const json = await data.json();
      console.log(json[1]);
      SetSuggestion(json[1]);
      dispatch( cacheSearch({ [searchQuery] : json[1]}))
    };



  return (
    <div className="flex grid-flow-col w-full justify-between shadow-md ">

        <div className=" col-span-1 flex">
            <img onClick={toggleHandle} className="  px-1 w-14 h-14 -my-1 hover:cursor-pointer " alt="menu" src="https://static.thenounproject.com/png/703781-200.png"/>
          <a href="/"> <img className=" w-24 h-6 m-3 hover:cursor-pointer" alt="Ytd" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlHMUb8U4VeW2y-RflH7U7Yp0tsx1hJv0PwQ&s" /></a>
        </div>

        <div className=" col-span-10 flex my-[1px]">
            <input value={searchQuery}  onChange={(e)=>SetSearchQuery(e.target.value)} onFocus={()=>SetShow(true)} onBlur={()=>SetShow(false)} className=" w-[510px] h-9 p-4 border border-gray-700 rounded-l-full my-2" type="text" placeholder="Search" />
            <button><img className="w-9 h-9 p-2  border border-gray-700 rounded-r-full bg-gray-100" alt="Ytd" src="https://static.vecteezy.com/system/resources/thumbnails/013/760/688/small/search-icon-in-dark-colors-magnifying-glass-signs-for-web-or-mobile-interface-png.png" /></button>
            <button><img className="w-9 h-9 p-2  border border-gray-700 rounded-full bg-gray-100 mx-2" alt="Ytd" src="https://www.iconpacks.net/icons/1/free-microphone-icon-342-thumb.png" /></button>

            {show && searchQuery && <div className="absolute top-12 bg-white py-2 px-2 w-[32.1rem] shadow-lg rounded-xl border border-gray-200">
                 <ul>
                     {suggestion.map((value , index)=> <li key={index} className="py-2 px-3 shadow-sm hover:bg-gray-100"> 🔍 {value} </li>)}               
                </ul>
           </div>}
        </div>

        <div className=" col-span-1  flex align-content-center">
        <img className="px-1 w-8 h-7  my-3 hover:cursor-pointer " alt="menu" src="https://static.thenounproject.com/png/125745-200.png"/>
        <img className="px-1  w-8 h-7 my-3 mr-3 hover:cursor-pointer" alt="Ytd" src="https://cdn-icons-png.flaticon.com/512/1144/1144760.png" />
        </div>
    </div>
  )
}

export default Head