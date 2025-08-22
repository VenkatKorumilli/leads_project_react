import { useFormik } from 'formik'
import React from 'react'
import { useParams } from 'react-router-dom'
import { useGetLeadDetailsByIdQuery } from '../../services/leadsApi'

function EditLead() {

      var {id} = useParams()

      var   {isLoading,data}   = useGetLeadDetailsByIdQuery(id)
     console.log(data)
   var leadForm = useFormik({
   initialValues:{
   _id:"",
   name:"",
   email:"",
   phone:"",
   courseInterested:"",
   status:"New",
   },

   onSubmit:(values)=>{

   }

   })

  return (
     <div className='border border-primary border-5 m-2 p-5'>
    <form onSubmit={leadForm.handleSubmit}>
    <div className='d-flex align-items-center'>
    <b>Name :&nbsp;</b><input className='form-control w-50 border-dark' type='text' {...leadForm.getFieldProps('name')} />
    </div><br></br>
      <div className='d-flex align-items-center'>
    <b>Email :&nbsp;</b><input className='form-control w-50 border-dark' type='text' {...leadForm.getFieldProps('email')} />
    </div><br></br>
      <div className='d-flex align-items-center'>
    <b>Phone :&nbsp;</b><input className='form-control w-50 border-dark' type='text' {...leadForm.getFieldProps('phone')}/>
    </div><br></br>
    <div className='d-flex align-items-center'>
    <b>Course :&nbsp;</b><input className='form-control w-50 border-dark' type='text' {...leadForm.getFieldProps('courseInterested')}/>
    </div><br></br>
    <div>
    <button className='btn btn-success' >Update Lead</button>
    </div>
    </form>
    </div>
  )
}

export default EditLead