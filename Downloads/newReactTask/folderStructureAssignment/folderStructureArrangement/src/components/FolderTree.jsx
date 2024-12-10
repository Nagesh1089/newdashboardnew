import React, { useState } from "react";
import Folder from "./Folder";

const initialData = {
  Documents: ["Document1.jpg", "Document2.jpg", "Document3.jpg"],
  Desktop: ["Screenshot1.jpg", "videopal.mp4"],
  Downloads: {
    Drivers: ["Printerdriver.dmg", "cameradriver.dmg"],
    Applications: [
      "Webstorm.dmg",
      "Pycharm.dmg",
      "FileZila.dmg",
      "Mattermost.dmg",
    ],
    "chromedriver.dmg": null,
  },
};

const FolderTree = () => {
  const [data, setData] = useState(initialData);

  const updateTree = (tree, path, callback) => {
    if (path.length === 0) {
      callback(tree);
    } else {
      const [current, ...rest] = path;
      if (tree[current]) {
        updateTree(tree[current], rest, callback);
      }
    }
  };

  const handleCreate = (path, name, isFolder) => {
    const updatedData = { ...data };
    updateTree(updatedData, path, (node) => {
      if (isFolder) node[name] = {};
      else if (Array.isArray(node)) node.push(name);
    });
    setData(updatedData);
  };

  const handleEdit = (path, oldName, newName) => {
    const updatedData = { ...data };
    updateTree(updatedData, path, (node) => {
      if (Array.isArray(node)) {
        const index = node.indexOf(oldName);
        if (index !== -1) node[index] = newName;
      } else {
        node[newName] = node[oldName];
        delete node[oldName];
      }
    });
    setData(updatedData);
  };

  const handleDelete = (path, name) => {
    const updatedData = { ...data };
    updateTree(updatedData, path, (node) => {
      if (Array.isArray(node)) {
        const index = node.indexOf(name);
        if (index !== -1) node.splice(index, 1);
      } else {
        delete node[name];
      }
    });
    setData(updatedData);
  };

  return (
    <div>
      <Folder
        data={data}
        path={[]}
        onCreate={handleCreate}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default FolderTree;
