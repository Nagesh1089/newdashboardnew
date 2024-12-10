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

  const handleAdd = (path, name, isFolder) => {
    const updateTree = (tree, path) => {
      if (path.length === 0) {
        if (isFolder) {
          tree[name] = {};
        } else {
          tree.push(name);
        }
      } else {
        const [current, ...rest] = path;
        if (tree[current]) updateTree(tree[current], rest);
      }
    };

    const updatedData = { ...data };
    updateTree(updatedData, path);
    setData(updatedData);
  };

  const handleDelete = (path, name) => {
    const updateTree = (tree, path) => {
      if (path.length === 0) {
        if (Array.isArray(tree)) {
          const index = tree.indexOf(name);
          if (index !== -1) tree.splice(index, 1);
        } else {
          delete tree[name];
        }
      } else {
        const [current, ...rest] = path;
        if (tree[current]) updateTree(tree[current], rest);
      }
    };

    const updatedData = { ...data };
    updateTree(updatedData, path);
    setData(updatedData);
  };

  return (
    <div>
      <Folder data={data} path={[]} handleAdd={handleAdd} handleDelete={handleDelete} />
    </div>
  );
};

export default FolderTree;
