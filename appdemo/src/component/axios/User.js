import React, { useState } from 'react'
import axios from "axios"

export default function User() {
    const [User, setUser] = useState([]);
    const [gender, setGender] = useState("all");

    const getData = () => {
        axios.get("https://randomuser.me/api/?results=20")
        .then((res) => {
            setUser(res.data.results);
            console.log(res.data.results);
        }).catch((error) => {
            console.log(error);
            alert("SOMETHING WENT WRONG!");
        })
    }

  return (
    <div>
        <h2>USER INFORMATION</h2>
        <button className="btn btn-outline-success" onClick={getData}>GET DATA</button>
        {
            User.length > 0 ? 
            <div>
                <input type="radio" name="gender" value="all" checked={gender === "all"} onChange={(e) => setGender(e.target.value)} defaultChecked />ALL
                <input type="radio" name="gender" value="male" checked={gender === "male"} onChange={(e) => setGender(e.target.value)} />MALE
                <input type="radio" name="gender" value="female" checked={gender === "female"} onChange={(e) => setGender(e.target.value)} />FEMALE
                <div>
                    <table className="table table-hover">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>NAME</th>
                                <th>IMAGE</th>
                                <th>GENDER</th>
                                <th>EMAIL</th>
                                <th>CITY</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                // filter based on radio buttons
                                // let filteredData = User.filter(user => user.gender == "male");
                                User.filter(user => gender === "all" || user.gender === gender ).map((user, index) => {
                                // User.map((user, index) => {
                                    return (
                                        <tr>
                                            <td>{index+1}</td>
                                            <td>{user.name.first}</td>
                                            <td><img src={user.picture.medium} width={80} height={80} /></td>
                                            <td>{user.gender}</td>
                                            <td>{user.email}</td>
                                            <td>{user.location.city}</td>
                                        </tr>
                                    )
                                })
                            }
                        </tbody>
                    </table>
                </div> 
            </div>
            : <h2 style={{color: "red"}}>NO USER INFORMATION</h2>
        }
    </div>
  )
}
