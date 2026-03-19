import { useState, useEffect } from "react";
import axios from "axios";

const API = "https://yono-0fu1.onrender.com/api/apps";

export default function AppForm({ refresh, editing }) {

 const [form, setForm] = useState({
  name: "",
  bonus: "",
  withdraw: "",
  icon: "",
  downloadLink: "",
  isNew: false,
  metatitle: "",
  metadescription: ""
 });

 const [uploading, setUploading] = useState(false);

 useEffect(() => {
  if (editing) {
   setForm(editing);
  }
 }, [editing]);


 const handleChange = (e) => {
  const { name, value, type, checked } = e.target;
  setForm({ ...form, [name]: type === "checkbox" ? checked : value });
 };


 /* CLOUDINARY IMAGE UPLOAD */

 const uploadImage = async (file) => {

  const data = new FormData();
  data.append("file", file);
  data.append("upload_preset", "yonogames"); // your preset

  setUploading(true);

  const res = await axios.post(
   "https://api.cloudinary.com/v1_1/drdtrgnay/image/upload",
   data
  );

  setUploading(false);

  setForm({ ...form, icon: res.data.secure_url });

 };


 const submit = async (e) => {

  e.preventDefault();

  if (editing) {
   await axios.put(`${API}/${editing._id}`, form);
  } else {
   await axios.post(API, form);
  }

  setForm({
   name: "",
   bonus: "",
   withdraw: "",
   icon: "",
   downloadLink: "",
   isNew: false,
   metatitle: "",
   metadescription: ""
  });

  refresh();
 };


 return (

<form className="form" onSubmit={submit}>

<input
 name="name"
 placeholder="App Name"
 value={form.name}
 onChange={handleChange}
/>

<input
 name="bonus"
 placeholder="Bonus"
 value={form.bonus}
 onChange={handleChange}
/>

<input
 name="withdraw"
 placeholder="Min Withdraw"
 value={form.withdraw}
 onChange={handleChange}
/>

<input
 name="metatitle"
 placeholder="Meta Title"
 value={form.metatitle}
 onChange={handleChange}
/>

<input
 name="metadescription"
 placeholder="Meta Description"
 value={form.metadescription}
 onChange={handleChange}
/>


{/* IMAGE UPLOAD */}

<input
 type="file"
 onChange={(e) => uploadImage(e.target.files[0])}
/>

{uploading && <p>Uploading image...</p>}

{form.icon && (
 <img
  src={form.icon}
  width="60"
  style={{ borderRadius: "8px", marginTop: "5px" }}
 />
)}


<input
 name="downloadLink"
 placeholder="Download Link"
 value={form.downloadLink}
 onChange={handleChange}
/>


<label className="toggle-label">
  New App
  <div className="toggle-switch">
    <input
      type="checkbox"
      name="isNew"
      checked={form.isNew}
      onChange={handleChange}
    />
    <span className="toggle-slider"></span>
  </div>
</label>


<button type="submit">
 {editing ? "Update App" : "Add App"}
</button>

</form>

 );
}