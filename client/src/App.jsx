
import { useEffect, useState, useRef } from "react";
import io from "socket.io-client";
import { v4 as uuidv4 } from "uuid";

import "./App.css";

function App() {

  const [formInputs, setFormInputs] = useState({
    name: "",
    age: "",
    phone: "",
  });

  const [crudData, setCrudData] = useState([]);
  const [isEdit, setIsEdit] = useState(false);

  const socket = useRef(null);

  
  useEffect(() => {

    const newSocket = io("http://localhost:3000");

    socket.current = newSocket;

    newSocket.on("crudData", (response) => {
      setCrudData(response);
    });

    return () => {
      newSocket.off("crudData");
      newSocket.disconnect();
      socket.current = null;
    };

  }, []);

  
  const handleInput = (event) => {

    const { name, value } = event.target;

    setFormInputs((prev) => ({
      ...prev,
      [name]: value,
    }));

  };

  
  const handleSubmit = () => {

    socket.current.emit("data", {
      ...formInputs,
      id: uuidv4(),
    });

    setFormInputs({
      name: "",
      age: "",
      phone: "",
    });

  };

  
  const getEditData = (data) => {

    setFormInputs(data);
    setIsEdit(true);

  };


  const handleEdit = () => {

    socket.current.emit("editData", formInputs);

    setFormInputs({
      name: "",
      age: "",
      phone: "",
    });

    setIsEdit(false);

  };

  
  const handleDelete = (id) => {

    socket.current.emit("deleteData", id);

  };

  return (
    <>
      <h1>CRUD Operations</h1>

      <div className="form-fields">

        <input
          onChange={handleInput}
          className="input-field"
          name="name"
          placeholder="Enter your Name"
          value={formInputs.name}
        />

        <input
          onChange={handleInput}
          className="input-field"
          name="age"
          placeholder="Enter your Age"
          value={formInputs.age}
        />

        <input
          onChange={handleInput}
          className="input-field"
          name="phone"
          placeholder="Enter your Phone Number"
          value={formInputs.phone}
        />

        <button onClick={isEdit ? handleEdit : handleSubmit}>
          {isEdit ? "Edit" : "Add"} Data
        </button>

      </div>

      <table>
        <tbody>

          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Phone Number</th>
            <th></th>
            <th></th>
          </tr>

          {crudData.map((data) => (

            <tr key={data.id}>

              <td>{data.name}</td>

              <td>{data.age}</td>

              <td>{data.phone}</td>

              <td>
                <button onClick={() => getEditData(data)}>
                  Edit
                </button>
              </td>

              <td>
                <button onClick={() => handleDelete(data.id)}>
                  Delete
                </button>
              </td>

            </tr>

          ))}

        </tbody>
      </table>

    </>
  );
}

export default App;