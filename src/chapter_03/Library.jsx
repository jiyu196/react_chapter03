import React from "react";
import Book from "./Book";
import Book1 from "./Book1";

function Library() {
  return (
      <div>
        <Book name="처음 만난 파이썬" numOfPage={300}/>
        <Book bane="처음 만난 AWS" numOfPage={400}/>
        <Book bane="처음 만난 리액트" numOfPage={500}/>
      </div>
  );
}

export default Library;