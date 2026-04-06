import { useState } from "react";
import {addItems, IncrementItems, DecrementItems} from "../Stored/CartSlicer"
import {useDispatch} from "react-redux"


export default function RestInfo({restData}){
    const [count, setCount] = useState(0);
    const dispatch = useDispatch()

    function handleAdditems(){
        setCount(1);
        dispatch(addItems(restData))
    }

    function handleIncrementItems(){
        setCount(count+1);
        dispatch(IncrementItems(restData))
    }

    function handleDecrementItems(){
        setCount(count-1);
        dispatch(DecrementItems(restData))
    }

    return(
        <>
        <div className="flex w-full justify-between mb-2 pb-2">
           <div className="w-[70%]">
             <p className="text-2xl text-gray-700 font-semibold mb-1">{restData?.name}</p>
             <p className="text-xl">{"₹"+ ("defaultPrice" in restData ? restData?.defaultPrice/100:restData?.price/100)}</p>
             <samp className="text-green-900">{restData?.ratings?.aggregatedRating?.rating}</samp>
             <samp>{"("+restData?.ratings?.aggregatedRating?.ratingCountV2+")"}</samp>
             <p>
                {restData?.description}
             </p>
           </div>
           <div className="w-[20%] relative h-42">
            <img className="w-60 h-36 object-cover rounded-3xl" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+restData.imageId}></img>
            {
               count===0?(<button className="absolute bottom-1 left-20 rounded-xl text-2xl text-green-600 px-6 py-2 shadow-md border border-white bg-white" onClick={()=>handleAdditems()}>ADD</button>):(
                <div className="absolute bottom-1 left-20 flex gap-3 text-2xl text-green-600 px-6 py-2 shadow-md border border-white bg-white rounded-2xl">
                    <button onClick={()=>handleDecrementItems()}>-</button>
                    <span>{count}</span>
                    <button onClick={()=>handleIncrementItems()}>+</button>
                </div>
               )
            }
            
           </div>
        </div>
        <hr className="mb-6 mt-2"></hr>
        </>
    )
}