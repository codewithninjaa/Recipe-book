import React from 'react'
import { nanoid } from 'nanoid'

import { useForm } from 'react-hook-form';

const Create = () => {
  const {register,handleSubmit}=useForm()

  const SubmitHandler=(data)=>{
    data.id=nanoid();
    console.log(data);

  }
  return (
    <form onSubmit={handleSubmit(SubmitHandler)}>

      <input className=' block border-b outline-0 p-2' {...register("title")} type="text" placeholder="Recipe title" />

      <small className='text-red-400'> this is how the error is shown</small>

<input className=' block border-b outline-0 p-2' {...register("image")} type="url" placeholder="enter image url" />

 <small className='text-red-400'> this is how the error is shown</small>

 <textarea className=' block border-b outline-0 p-2' {...register("description")} placeholder="enter description"></textarea>
 <small className='text-red-400'> this is how the error is shown</small>

 <textarea className=' block border-b outline-0 p-2' {...register("ingredients")}  placeholder="write ingredients"></textarea>
 <small className='text-red-400'> this is how the error is shown</small>


<textarea className=' block border-b outline-0 p-2' {...register("instructions")}  placeholder=" write instructions"></textarea>
 <small className='text-red-400'> this is how the error is shown</small>

 <select className=' block border-b outline-0 p-2' {...register("categories")}  >
  <option value="cat-1">category1</option>
  <option value="cat-2">category2</option>
  <option value="cat-3">category3</option>
 </select>
<button className='block mt-2 bg-gray-900 px-4 py-2 rounded'>save recipe</button>
    </form>

  );
}

export default Create
