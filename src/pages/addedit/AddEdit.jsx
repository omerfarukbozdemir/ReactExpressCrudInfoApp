import { useState, useEffect } from 'react';
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

import "./AddEdit.css";

const initialState = {
  name: "",
  email: "",
  country: "",
  contact: "",
};

export const AddEdit = () => {
  const [data, setData] = useState(initialState);
  const { name, email, country, contact } = data;
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if(id){
        getSingleUser(id);
    }
  }, [id])
  

  const getSingleUser = async (id) => {
    const res = await axios.get(`http://localhost:5000/users/${id}`);
    if (res.status === 200) {
      setData({...res.data});
    }
}

  const createUser = async (data) => {
    const res = await axios.post("http://localhost:5000/users/", data);
    if (res.status === 200) {
      toast.success(res.data);
    }
  };
  const updateUser = async (data,id) => {
    const res = await axios.put(`http://localhost:5000/users/${id}`, data);
    if (res.status === 200) {
      toast.success(res.data);
    }
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !country || !contact) {
      toast.error("Lütfen tüm bilgileri doldurunuz");
      return;
    }
    if(!id){
        createUser(data);
    }else{
        updateUser(data,id)
    }
    navigate("/");
  };
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
    console.log(data);
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className="input-wrapper">
          <label htmlFor="name">Isim</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Isim giriniz.."
            onChange={handleInputChange}
            value={name}
          />
        </div>
        <div className="input-wrapper">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Email giriniz.."
            onChange={handleInputChange}
            value={email}
          />
        </div>
        <div className="input-wrapper">
          <label htmlFor="country">Ulke</label>
          <input
            type="text"
            id="country"
            name="country"
            placeholder="Sehir giriniz.."
            onChange={handleInputChange}
            value={country}
          />
        </div>
        <div className="input-wrapper">
          <label htmlFor="contact">Iletisim</label>
          <input
            type="text"
            id="contact"
            name="contact"
            placeholder="Iletisim giriniz.."
            onChange={handleInputChange}
            value={contact}
          />
        </div>
        <input type="submit" className="btn btn-success" value={id ? "Güncelle" : "Ekle"} />
      </form>
    </div>
  );
};

export default AddEdit;
