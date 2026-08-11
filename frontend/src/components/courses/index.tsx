import { useEffect, useState } from "react";
import "./styles/courses.css"
import CourseCardList from "./ui/CourseCardList";
import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import api from "../../lib/api";
import ConnectionError from "../common/ConnectionError";




// Type definition for course data from API
interface ApiCourse {
  id: number;
  title: string;
  url_link_name: string;
  category: string;
  duration: number;
  level: string;
  indian_fee: number;
  foreign_fee: number;
  course_image: string;
}

// Type definition for component course data
interface CourseCard {
  id: number;
  title: string;
  course_description: string;
  duration: string;
  category: string;
  assignments: number;
  indian_fee: number;
  originalPrice: string;
  course_image: string;
  url_link_name: string;
  level: string;
}

const Courses = () => {
  const [courses, setCourses] = useState<CourseCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await api.get("courses/");

      if (res?.data?.success && Array.isArray(res.data.courses)) {
        // Transform API response to component format
        const mappedCourses: CourseCard[] = res.data.courses.map((course: ApiCourse) => ({
          id: course.id,
          title: course.title,
          course_description: `${course.category} course - ${course.duration} weeks`,
          duration: `${course.duration} weeks`,
          category: course.category,
          assignments: 0, // Not available in courses list API
          indian_fee: course.indian_fee,
          originalPrice: "5,999", // Default value
          course_image: course.course_image ? `${api.defaults.baseURL}${course.course_image}` : "",

          url_link_name: course.url_link_name,
          level: course.level || 'Beginner' // Added missing level property
        }));

        setCourses(mappedCourses);
        setError(null);
      } else {
        setError("Failed to load courses");
      }
    } catch (error: any) {
      console.error("Error fetching courses:", error);
      setError(error.response?.data?.message || "Failed to load courses. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  return (
    <section className="CourseComp">
      <div className="CourseComp-container">
        <Link to="/">
          <button className="flex items-center gap-2 text-gray-600 font-bold py-2 px-0 sm:px-24 rounded">
            <FaArrowLeft />
            Back
          </button>
        </Link>

        <div className="CourseComp-header">
          <h1 className="CourseComp-heading">Courses</h1>
          <p className="CourseComp-subheading">
            Explore all AI & ML courses from Basic to Advance
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading courses...</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <ConnectionError
            title="Failed to Load Courses"
            message={error}
            onRetry={fetchCourses}
          />
        )}

        {/* Course List */}
        {!loading && !error && (
          <CourseCardList courses={courses} />
        )}

        {/* Empty State */}
        {!loading && !error && courses.length === 0 && (
          <div className="flex justify-center items-center py-20">
            <div className="text-center">
              <div className="text-gray-400 text-lg mb-2">📚</div>
              <p className="text-gray-600">No courses available at the moment.</p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default Courses
