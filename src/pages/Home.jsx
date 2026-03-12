import React, { useEffect, useState } from "react";
import {
  addPostData,
  deletePost,
  editPost,
  getPosts,
} from "../services/AllApi";

const Home = () => {
  const [postDetails, setPostDetails] = useState({
    comment: "",
    authorName: "",
    authorEmail: "",
    timeStamp: "",
  });
  const [data, setData] = useState([]);
  const [isEdit, setIsEdit] = useState(false);
  console.log(data);
  useEffect(() => {
    getAllPosts();
  }, []);

  const onSubmitClick = async () => {
    try {
      let apiResp = await addPostData(postDetails);
      if (apiResp.status == 201) {
        alert("Successfully added");
          getAllPosts();
      } else {
        alert(apiResp.response.data.message);
      }
    } catch (error) {
      console.log(error);
      alert("something went wrong while adding");
    }
  };

  const getAllPosts = async () => {
    try {
      let apiResp = await getPosts();
      if (apiResp.status == 200) {
        setData(apiResp.data);
      } else {
        alert(apiResp.response.data.message);
      }
    } catch (error) {
      console.log(error);
      alert("something went wrong while getting");
    }
  };

  const onEditClick = (eachPost) => {
    setPostDetails(eachPost);
    setIsEdit(true);
  };

  const editData = async () => {
    try {
      let apiResp = await editPost(postDetails._id, postDetails);
      if (apiResp.status == 200) {
        alert("updated");
        getAllPosts();
        setIsEdit(false);
        setPostDetails({
          comment: "",
          authorName: "",
          authorEmail: "",
          timeStamp: "",
        });
      } else {
        alert(apiResp.response.data.message);
      }
    } catch (error) {
      console.log(error);
      alert("something went wrong while getting");
    }
  };

  const onDeleteClick = async (id) => {
    try {
      let apiResp = await deletePost(id);
      if (apiResp.status == 200) {
        alert("deleted successfully");
        getAllPosts();
      } else {
        alert(apiResp.response.data.message);
      }
    } catch (error) {
      console.log(error);
      alert("something went wrong while getting");
    }
  };
  return (
    <>
      <div className="mx-10 bg-black text-white">
        <h2 className="my-4 text-center text-xl font-bold">
          Social Media Platform
        </h2>

        <div className="flex flex-col justify-center items-center max-h-lg mt-2 p-5">
          <input
            value={postDetails.comment}
            onChange={(e) =>
              setPostDetails({ ...postDetails, comment: e.target.value })
            }
            className="px-2 py-3 rounded-xl bg-white w-md text-gray-700 outline-0"
            type="text"
            placeholder="Enter comment"
          />
          <input
            value={postDetails.authorName}
            onChange={(e) =>
              setPostDetails({ ...postDetails, authorName: e.target.value })
            }
            className="px-2 py-3 rounded-xl bg-white w-md text-gray-700 outline-0 my-2"
            type="text"
            placeholder="Author Nmae"
          />
          <input
            value={postDetails.authorEmail}
            onChange={(e) =>
              setPostDetails({ ...postDetails, authorEmail: e.target.value })
            }
            className="px-2 py-3 my-2 rounded-xl bg-white w-md text-gray-700 outline-0"
            type="text"
            placeholder="Author Email"
          />
          <input
            value={postDetails.timeStamp}
            onChange={(e) =>
              setPostDetails({ ...postDetails, timeStamp: e.target.value })
            }
            className="my-2 px-2 py-3 rounded-xl bg-white w-md text-gray-700 outline-0"
            type="text"
            placeholder="Time"
          />
          {isEdit ? (
            <button
              onClick={editData}
              className="bg-yellow-700 p-2 w-md rounded-xl"
            >
              Edit
            </button>
          ) : (
            <button
              onClick={onSubmitClick}
              className="bg-green-700 p-2 w-md rounded-xl"
            >
              Submit
            </button>
          )}
        </div>
      </div>

      <div className="mx-10 ">
        {data?.length > 0 && (
          <div className="grid grid-cols-4 gap-3 p-2">
            {data.map((eachPost, i) => (
              <div className="max-w-sm bg-amber-200 p-2 text-center" key={i}>
                <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  {eachPost?.authorName}
                </h5>
                <h6>time: {eachPost?.timeStamp}</h6>
                <p className="font-normal text-gray-700 dark:text-gray-400">
                  {eachPost?.comment}
                </p>

                <div className="flex justify-around items-center">
                  <button
                    className="bg-yellow-500 p-2"
                    onClick={() => onEditClick(eachPost)}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDeleteClick(eachPost._id)}
                    className="bg-red-800 p-2"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Home;
