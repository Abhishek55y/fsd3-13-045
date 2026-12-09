
const Hello=()=>{
  return <h2>Welcome to React 19 </h2>;

};
const Book=()=>{
  return (<>
  <h1>Let's React</h1>
  <h2>Price:899</h2>
  <h3>Rating:4.7</h3>
  </>
  );

};


export default function App(){
  return(
    <>
    <h1 className=" text -4xl text-center bg-red-600 text-white my -2 
    p-2">
     Hello Abhishek
     </h1>
     <Hello/>
     <Book/>
     </>
  );
}

