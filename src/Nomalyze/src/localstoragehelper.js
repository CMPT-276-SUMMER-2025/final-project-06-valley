import {useState, useEffect} from "react";

export default function getPlanName() {
    const [name, setName] = useState("")

    const handleSubmit = () => {
        localStorage.setItem("planName", name);
    }
}