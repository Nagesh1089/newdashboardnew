import React, { useState } from "react";

const Folder = ({ data, path, handleAdd, handleDelete }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleFolder = () => setIsOpen(!isOpen);

  const renderContent = () => {
    if (Array.isArray(data)) {
      return data.map((file, index) => (
        <div key={index} style={{ paddingLeft: "20px" }}>
          📄 {file}{" "}
          <button onClick={() => handleDelete(path, file)}>Delete</button>
        </div>
      ));
    }

    return Object.entries(data).map(([key, value], index) => (
      <div key={index} style={{ paddingLeft: "20px" }}>
        <div>
          <span onClick={toggleFolder} style={{ cursor: "pointer" }}>
            {isOpen ? "📂" : "📁"} {key}
          </span>
          <button onClick={() => handleDelete(path, key)}>Delete</button>
        </div>
        {isOpen && (
          <Folder
            data={value}
            path={[...path, key]}
            handleAdd={handleAdd}
            handleDelete={handleDelete}
          />
        )}
      </div>
    ));
  };

  return <div>{renderContent()}</div>;
};

export default Folder;
