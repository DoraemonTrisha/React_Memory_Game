import React, { useEffect, useState } from 'react'
import "./home.style.css";
const Home = () => {

    const[data,setData]=useState([])

    const fetchData=async()=>{
        const res=await fetch('https://fakestoreapi.com/products')
        const result= await res.json();
       const newData= result.map((res)=>{
               res.show=false;
               return res
        })
        setData(newData)
        // console.log(result)
    }

    const showCell=(id)=>{
        const updatedData= data.map((item)=>{
            if(item.id==id){
                item.show=!item.show
                return item
            }else{
                return item
            }
        })
        setData(updatedData)
    }

    useEffect(()=>{
       fetchData()
    },[])
  return (
    <>
      <table border={1}>
        <thead></thead>
        <tbody>
             <tr>
                {
                  data.slice(0,5).map((item)=>{
                    return (
                        <td onClick={()=>showCell(item.id)} className={item.show==false ? "hidden":"show"}>
                            <img className={item.show==false ? "imghidden":"imgshow"} src={item.image} alt={item.title} />
                            <p>{item.title}</p>
                        </td>
                    )
                  })
                }
             </tr>
             <tr>
             {
                  data.slice(5,10).map((item)=>{
                    return (
                        <td  onClick={()=>showCell(item.id)} className={item.show==false ? "hidden":"show"}>
                            <img className={item.show==false ? "imghidden":"imgshow"} src={item.image} alt="" />
                            <p>{item.title}</p>
                        </td>
                    )
                  })
                }
             </tr>
             <tr>
             {
                  data.slice(10,15).map((item)=>{
                    return (
                        <td onClick={()=>showCell(item.id)} className={item.show==false ? "hidden":"show"}>
                            <img className={item.show==false ? "imghidden":"imgshow"} src={item.image} alt="" />
                            <p>{item.title}</p>
                        </td>
                    )
                  })
                }
             </tr>
             <tr>
             {
                  data.slice(15,20).map((item)=>{
                    return (
                        <td onClick={()=>showCell(item.id)} className={item.show==false ? "hidden":"show"}>
                            <img className={item.show==false ? "imghidden":"imgshow"} src={item.image} alt="" />
                            <p>{item.title}</p>
                        </td>
                    )
                  })
                }
             </tr>
        </tbody>
      </table>
    </>
  )
}

export default Home
