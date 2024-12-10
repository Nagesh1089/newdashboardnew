import React, { useState } from "react";

const Folder = ({ data, path, onCreate, onEdit, onDelete }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [editMode, setEditMode] = useState(null);
  const [newName, setNewName] = useState("");

  const toggleFolder = () => setIsOpen(!isOpen);

  const renderContent = () => {
    if (Array.isArray(data)) {
      return data.map((file, index) => (
        <div key={index} style={{ paddingLeft: "20px" }}>
          {editMode === file ? (
            <>
              <input
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
              <button
                onClick={() => {
                  onEdit(path, file, newName);
                  setEditMode(null);
                }}
              >
                Save
              </button>
            </>
          ) : (
            <>
              📄 {file} <button onClick={() => setEditMode(file)}>Edit</button>
              <button onClick={() => onDelete(path, file)}>Delete</button>
            </>
          )}
        </div>
      ));
    }

    return Object.entries(data).map(([key, value], index) => (
      <div key={index} style={{ paddingLeft: "20px" }}>
        <div>
          <span onClick={toggleFolder} style={{ cursor: "pointer" }}>
            {isOpen ? "📂" : "📁"} {key}
          </span>
          <button onClick={() => onDelete(path, key)}>Delete</button>
          <button onClick={() => setEditMode(key)}>Edit</button>
          {editMode === key && (
            <>
              <input
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
              <button
                onClick={() => {
                  onEdit(path, key, newName);
                  setEditMode(null);
                }}
              >
                Save
              </button>
            </>
          )}
        </div>
        {isOpen && (
          <Folder
            data={value}
            path={[...path, key]}
            onCreate={onCreate}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        )}
      </div>
    ));
  };

  return (
    <div>
      {renderContent()}
      <div style={{ paddingLeft: "20px" }}>
        <input
          placeholder="New name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <button onClick={() => onCreate(path, newName, false)}>Add File</button>
        <button onClick={() => onCreate(path, newName, true)}>
          Add Folder
        </button>
      </div>
    </div>
  );
};

export default Folder;
