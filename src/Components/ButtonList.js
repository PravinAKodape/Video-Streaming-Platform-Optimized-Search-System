import Button from "./Button";

const ButtonList = () => {
 
  const List =["All" ,"Gaming","Songs","Live" ,"Soccer","Cricket","Cooking","Misson","Sitcom","Cricket-slege" ,"Pyar" , "Crick", "Cricket-Newsletter","Newsletter" ,"Open"]

  return (
    <div className="flex w-full">
      {List.map((list , index)=><Button key={index} name={list} />)}
    </div>
  );
};

export default ButtonList;
