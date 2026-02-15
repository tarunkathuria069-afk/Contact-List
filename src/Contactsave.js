import React, { useState } from "react";
import db from "./Db";
import { CgNametag } from "react-icons/cg";
import { SiNamecheap } from "react-icons/si";
import { BiPhoneCall } from "react-icons/bi";
const Contactsave = (setonopen) => {
  var [obj, setobj] = useState({
    Name: "",
    Phone: "",
  });
  function item(e) {
    setobj({ ...obj, [e.target.name]: e.target.value });
  }
  function submit(e) {
    e.preventDefault();
    db.ref("Record").push(obj);
    alert("Data saved successfully");
  }
  return (
    <div>
      <center>
        <form id="form" onSubmit={submit}>
          <SiNamecheap className="tag" size={25}></SiNamecheap>
          <input
            type="text"
            name="Name"
            onChange={item}
            id="name"
            placeholder="Enter Name:"
          ></input>
          <br />
          <BiPhoneCall className="tagphone" size={25}></BiPhoneCall>
          <input
            name="Phone"
            type="text"
            onChange={item}
            placeholder="Enter Phone:"
          ></input>

          <button id="btn" className="btn btn-success">
            Save
          </button>
          <br />
        </form>
      </center>
    </div>
  );
};

export default Contactsave;
