import React from "react";
import DefaultAvatar from "../../assets/images/avatar.png"; // Ajusta la ruta según tu proyecto

const Avatar = ({ size = 80 }) => {
    return (
        <img
            src={DefaultAvatar}
            alt="Avatar"
            style={{
                width: size,
                height: size,
                borderRadius: "50%",
                objectFit: "cover",
                boxShadow: "0 4px 15px rgba(0,0,0,0.15)"
            }}
        />
    );
};

export default Avatar;
