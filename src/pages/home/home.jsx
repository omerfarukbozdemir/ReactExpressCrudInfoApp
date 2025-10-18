import { useState, useEffect } from 'react';
import axios from "axios";
import "./home.css"
import { Link} from "react-router-dom";

export const Home = () => {
    const [data, setData] = useState([]);

    useEffect(()=>{
        getUsers();

    }, [])

    const getUsers= async() =>{
        const res = await axios.get("http://localhost:5000/users");
        
        
        if(res.status ===200){
            setData(res.data);
        }
        

    }
    const onDeleteUser = async(id)=>{
        if(window.confirm("Sileceginizden emin misiniz?")){
            const res = await axios.delete(`http://localhost:5000/users/${id}`);
            if(res.status ===200){
                getUsers();
            }
        }
    }
  return (
    <div className="table-wrapper">
        <table>
            <thead>
                <tr>
                    <th>No.</th>
                    <th>Isim</th>
                    <th>Email</th>
                    <th>Sehir</th>
                    <th>Iletisim</th>
                    <th>Aksiyon</th>
                </tr>
            </thead>
            <tbody>
                {data && data.map((user,index) =>(
                    <tr key={user.id}>
                    <td>{index+1}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.country}</td>
                    <td>{user.contact}</td>
                    <td>
                        <div className="buttons">
                            <Link to={`/update/${user.id}`}>
                            <button className="btn btn-success">Güncelle</button>
                            </Link>
                            <button className="btn btn-danger" onClick={()=> onDeleteUser(user.id)}>Sil</button>
                        </div>
                    </td>
                </tr>
                ))}
            </tbody>
        </table>
    </div>
  )
}
export default Home;
