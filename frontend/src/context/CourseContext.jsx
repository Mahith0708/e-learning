import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import { server } from "../main";

const CourseContext = createContext();

export const CourseContextProvider = ({ children }) => {
  const [courses, setCourses] = useState([]);
  const [course, setCourse] = useState(null);
  const [mycourse, setMyCourse] = useState([]);

  // ------------------ FETCH ALL COURSES ------------------
  async function fetchCourses() {
    try {
      const { data } = await axios.get(`${server}/api/course/all`);
      setCourses(data.courses);
    } catch (error) {
      console.log("fetchCourses error:", error.response?.data || error.message);
    }
  }

  // ------------------ FETCH SINGLE COURSE ------------------
  async function fetchCourse(id) {
    try {
      const { data } = await axios.get(`${server}/api/course/${id}`);
      setCourse(data.course);
    } catch (error) {
      console.log("fetchCourse error:", error.response?.data || error.message);
    }
  }

  // ------------------ FETCH MY COURSES ------------------
  async function fetchMyCourse() {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const { data } = await axios.get(`${server}/api/mycourse`, {
        headers: { token },
      });
      setMyCourse(data.courses);
    } catch (error) {
      console.log("fetchMyCourse error:", error.response?.data || error.message);
    }
  }

  useEffect(() => {
    fetchCourses();
    const token = localStorage.getItem("token");
    if (token) fetchMyCourse();
  }, []);

  return (
    <CourseContext.Provider
      value={{
        courses,
        fetchCourses,
        course,
        fetchCourse,
        mycourse,
        fetchMyCourse,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
};

export const CourseData = () => useContext(CourseContext);
