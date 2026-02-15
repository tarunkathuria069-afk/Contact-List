import React, { useEffect, useState } from "react";
import { CgClose } from "react-icons/cg";
import { FaSearch } from "react-icons/fa";
import { GrClose } from "react-icons/gr";
import { PiPlusCircle } from "react-icons/pi";
import Modal from "react-modal";
import Contactsave from "./Contactsave";
import db from "./Db";
import { HiUser } from "react-icons/hi";
import { RiAddCircleLine, RiCircleLine } from "react-icons/ri";
import { BiEdit, BiTrash } from "react-icons/bi";
import { log } from "firebase/firestore/pipelines";
Modal.setAppElement("#root");

const Contactheader = () => {
  const [onopen, setonopen] = useState(false);
  const [filtercontact, setfiltercontact] = useState([]);
  const [contacts, setcontacts] = useState([]);
  const [editopen, seteditopen] = useState(false);
  const [editcontact, seteditcontact] = useState(null);
  useEffect(() => {
    const contactsref = db.ref("Record");
    contactsref.on("value", (snapshot) => {
      var data = snapshot.val();
      if (data) {
        var allkeys = Object.keys(data);
        var item = allkeys.map((key) => ({
          id: key,
          ...data[key],
        }));
        setcontacts(item);
      } else {
        setcontacts([]);
      }
    });
  }, []);
  function search(e) {
    var keyword = e.target.value.toLowerCase();
    var result = contacts.filter((obj) => {
      return obj.Name.toLowerCase().includes(keyword);
    });
    setfiltercontact(result);
  }

  return (
    <>
      <div>
        <div className="header">
          <img src="images/contact.png" id="contactimg" alt="contact"></img>
          Firebase Contact App
        </div>
        <div id="input">
          <FaSearch
            size={28}
            color="grey"
            style={{ position: "absolute", marginLeft: "5px" }}
          />
          <input
            type="text"
            onChange={search}
            placeholder="Search Contact"
          ></input>
          <PiPlusCircle
            className="Addcontact"
            size={50}
            onClick={() => setonopen(true)}
            color="white"
          />
        </div>
        <div>
          {filtercontact.map((contact) => {
            return (
              <div className="bg-body">
                <div className="content" text-color="orange">
                  <HiUser size={40} />
                  <div className="body">
                    <h2>{contact.Name}</h2>
                    <p>{contact.Phone}</p>
                  </div>
                  <span id="icon">
                    <BiEdit
                      className="action-icon"
                      onClick={() => {
                        seteditopen(true);
                        seteditcontact(contact);
                      }}
                      size={30}
                    />
                    <BiTrash
                      onClick={() => {
                        if (window.confirm("Are ur sure to delete this")) {
                          db.ref("Record").child(contact.id).remove();
                        }
                      }}
                      size={30}
                      className="trash-icon"
                    />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <Modal id="Modal" isOpen={onopen}>
        <div id="model">
          <Contactsave />
          <CgClose
            size={30}
            onClick={() => setonopen(false)}
            className="close-icon"
          />
        </div>
      </Modal>
      <Modal isOpen={editopen}>
        {editcontact && (
          <div id="model">
            <CgClose
              size={30}
              onClick={() => seteditopen(false)}
              className="close-icon"
            />
            <p>Edit Name:</p>
            <input
              type="text"
              value={editcontact.Name}
              onChange={(e) => {
                seteditcontact({ ...editcontact, Name: e.target.value });
              }}
            />
            <p>Edit Phone:</p>
            <input
              type="text"
              value={editcontact.Phone}
              onChange={(e) => {
                seteditcontact({ ...editcontact, Phone: e.target.value });
              }}
            />
            <button
              onClick={() => {
                db.ref("Record").child(editcontact.id).update({
                  Name: editcontact.Name,
                  Phone: editcontact.Phone,
                });
                seteditopen(false);
                alert("Data update sucessfully");
              }}
              className="btn btn-primary"
            >
              Save
            </button>
          </div>
        )}
      </Modal>
    </>
  );
};

export default Contactheader;
