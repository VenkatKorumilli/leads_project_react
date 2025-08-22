import React from "react";

import { Link } from "react-router-dom";
import {  useGetAllLeadsQuery, useDeleteLeadMutation, useLazyGetAllLeadsQuery, } from "../../services/leadsApi";

function Leads() {
  var { isLoading, data } = useGetAllLeadsQuery();
 var [deleteLeadFn] = useDeleteLeadMutation()
   var [getAllLeadsFn]  = useLazyGetAllLeadsQuery()
 
  console.log(data);


  function deleteLead(id){
   deleteLeadFn(id).then((res)=>{console.log(res)
   alert("Deleted Successfully")
   getAllLeadsFn()
   })
  }




  return (
    <div>
     {
     isLoading && <h1>Loading</h1>
     }
      <div className="d-flex justify-content-between align-items-center">
        <h1>Leads</h1>
        <Link className="btn btn-success" to="/addLead">
          <i className="bi bi-clipboard2-plus-fill"></i> Add Lead
        </Link>
      </div>
      <div>
        <table className="table table-striped table-bordered table-responsive">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Course</th>
              <th>Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {!isLoading &&
              data?.map((lead) => {
                return (
                  <tr>
                    <td>{lead.name}</td>
                    <td>{lead.email}</td>
                    <td>{lead.phone}</td>
                    <td>{lead.courseInterested}</td>
                    <td>{lead.createdAt}</td>
                    <td>{lead.status}</td>
                    <td>
                    <Link className="btn btn-warning me-2" to={`/editLead/${lead['_id']}`}>Edit</Link>
                    <button className="btn btn-danger" onClick={()=>{deleteLead(lead['_id'])}}>Delete</button>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Leads;
