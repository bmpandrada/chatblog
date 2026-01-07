import React, { useEffect, useState } from "react";
import Page from "./Page";
import { useParams } from "react-router";
import Axios from "axios";

function ViewSinglePost() {
  const { id } = useParams();
  const [isPost, setPost] = useState({});
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await Axios.get(`/post/${id}`);
        setPost(res.data);
      } catch (error) {}
    };
    fetchData();
  }, [id]);
  console.log(isPost);
  return (
    <Page title='Fake Hardcoded Title'>
      <div className='d-flex justify-content-between'>
        <h2>{isPost.title}</h2>
        <span className='pt-2'>
          <a href='#' className='text-primary mr-2' title='Edit'>
            <i className='fas fa-edit'></i>
          </a>
          <a className='delete-post-button text-danger' title='Delete'>
            <i className='fas fa-trash'></i>
          </a>
        </span>
      </div>

      <p className='text-muted small mb-4'>
        <a href='#'>
          <img className='avatar-tiny' src='https://gravatar.com/avatar/b9408a09298632b5151200f3449434ef?s=128' />
        </a>
        Posted by <a href='#'>{isPost.author?.username}</a> on {new Date().toDateString(isPost.createdDate)}
      </p>

      <div className='body-content'>
        <p>{isPost.body}</p>
      </div>
    </Page>
  );
}

export default ViewSinglePost;
