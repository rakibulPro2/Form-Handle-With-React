import React, { useState } from "react";
import "./FormHandle.css";
import { Col, Container, Row, Table } from "react-bootstrap";
import { Bounce, toast, ToastContainer } from "react-toastify";

export default function FormHandle() {
  let [formData, setFormData] = useState({
    uname: "",
    uemail: "",
    uphone: "",
    umessage: "",
    index: "",
  });
  let [userData, setUserData] = useState([]);

  let changeValue = (event) => {
    let oldData = { ...formData };
    let inputName = event.target.name;
    let inputValue = event.target.value;
    oldData[inputName] = inputValue;
    setFormData(oldData);
  };
  let handleSubmit = (event) => {
    if (formData.index == "") {
      let filterUserExistData = userData.filter(
        (v, i) => v.uemail == formData.uemail || formData.uphone,
      );

      let currentUserData = {
        uname: formData.uname,
        uemail: formData.uemail,
        uphone: formData.uphone,
        umessage: formData.umessage,
      };
      let allUserData = [...userData, currentUserData];
      setUserData(allUserData);
      setFormData({
        uname: "",
        uemail: "",
        uphone: "",
        umessage: "",
        index: "",
      });
    } else {
      let editIndex = formData.index
      let oldData = userData
      oldData[editIndex]['uname'] = formData.uname
      oldData[editIndex]['uemail'] = formData.uemail
      oldData[editIndex]['uphone'] = formData.uphone
      oldData[editIndex]['umessage'] = formData.umessage
      setUserData(oldData)
      setFormData({
        uname: "",
        uemail: "",
        uphone: "",
        umessage: "",
        index: "",
      });
      
      toast.success("update Successfully", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });

    }

    event.preventDefault();
  };

  let deleteRow = (indexNumber) => {
    let filterDataAfterDelete = userData.filter((v, i) => i != indexNumber);
    setUserData(filterDataAfterDelete);
    toast.success("Data Delete", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });
  };

  let editRow = (indexNumber) => {
    let editedData = userData.filter((v, i) => i == indexNumber)[0];
    console.log(editedData);
    editedData["index"] = indexNumber;
    console.log(editedData);
    setFormData(editedData);
  };

  return (
    <>
      <Container fluid>
        <ToastContainer />
        <Container>
          <Row>
            <Col className="text-center py-3">
              <h3>Enquery Now</h3>
            </Col>
          </Row>
          <Row className="justify-center">
            <Col lg={5}>
              <form onSubmit={handleSubmit}>
                <div className="pb-3">
                  <label htmlFor="" className="form-label">
                    Name
                  </label>
                  <input
                    name="uname"
                    onChange={changeValue}
                    value={formData.uname}
                    type="text"
                    className="form-control"
                  />
                </div>
                <div className="pb-3">
                  <label htmlFor="" className="form-label">
                    Email
                  </label>
                  <input
                    name="uemail"
                    onChange={changeValue}
                    value={formData.uemail}
                    type="email"
                    className="form-control"
                  />
                </div>
                <div className="pb-3">
                  <label htmlFor="" className="form-label">
                    Phone
                  </label>
                  <input
                    name="uphone"
                    onChange={changeValue}
                    value={formData.uphone}
                    type="text"
                    className="form-control"
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="" className="form-label">
                    Message
                  </label>
                  <textarea
                    name="umessage"
                    onChange={changeValue}
                    value={formData.umessage}
                    className="form-control"
                    id=""
                    rows="3"
                  ></textarea>
                </div>
                <button className="btn btn-primary">
                  {formData.index !== "" ? "Update" : "Save"}
                </button>
              </form>
            </Col>
            <Col lg={7}>
              <Table striped bordered hover>
                <thead>
                  <tr>
                    <th>Id</th>
                    <th>UserName</th>
                    <th>Email</th>
                    <th>PHone</th>
                    <th>Message</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {userData.length >= 1 ? (
                    userData.map((obj, i) => {
                      return (
                        <tr>
                          <td>{i + 1}</td>
                          <td>{obj.uname}</td>
                          <td>{obj.uemail}</td>
                          <td>{obj.uphone}</td>
                          <td>{obj.umessage}</td>
                          <td className="action-button">
                            <button
                              onClick={() => deleteRow(i)}
                              className="btn btn-danger btn-sm"
                            >
                              Delete
                            </button>
                            <button
                              onClick={() => editRow(i)}
                              className="btn btn-primary btn-sm"
                            >
                              Update
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td className="text-center" colSpan={6}>
                        No data Found
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </Col>
          </Row>
        </Container>
      </Container>
    </>
  );
}
