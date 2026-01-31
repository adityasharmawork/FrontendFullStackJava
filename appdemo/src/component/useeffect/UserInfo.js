import React, { useEffect, useState } from 'react'
import axios from "axios"

export default function UserInfo() {
    const [User, setUser] = useState([]);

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

    useEffect(() => {
        getData();
    }, []);

    return (
        <div>
            <h2>USER INFORMATION</h2>
            {
                User.length > 0 ?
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
                                    User.map((user, index) => {
                                        // User.map((user, index) => {
                                        return (
                                            <tr>
                                                <td>{index + 1}</td>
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
                    : <h2 style={{ color: "red" }}>NO USER INFORMATION</h2>
            }
        </div>
    )
}
