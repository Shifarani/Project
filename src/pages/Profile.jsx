import { useState, useEffect } from "react";
import {
  Upload,
  FileText,
  Download,
} from "lucide-react";

export default function Profile() {
  const [user, setUser] = useState({
    name: "",
    email: "",
  });

  const [profileImage, setProfileImage] =
    useState(""); 

  const [resumeName, setResumeName] =
    useState("");

  const [resumeUrl, setResumeUrl] =
    useState("");

  useEffect(() => {
    const savedName =
      localStorage.getItem("name");

    const savedEmail =
      localStorage.getItem("email");

    const savedImage =
      localStorage.getItem(
        "profileImage"
      );

    const savedResumeName =
      localStorage.getItem(
        "resumeName"
      );

    const savedResumeUrl =
      localStorage.getItem(
        "resumeUrl"
      );

    setUser({
      name:
        savedName ||
        "Ankit Sharma",

      email:
        savedEmail ||
        "ankit@gmail.com",
    });

    if (savedImage)
      setProfileImage(savedImage);

    if (savedResumeName)
      setResumeName(
        savedResumeName
      );

    if (savedResumeUrl)
      setResumeUrl(
        savedResumeUrl
      );
  }, []);

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleImageUpload = (e) => {
    const file =
      e.target.files[0];

    if (!file) return;

    const reader =
      new FileReader();

    reader.onload = () => {
      setProfileImage(
        reader.result
      );

      localStorage.setItem(
        "profileImage",
        reader.result
      );
    };

    reader.readAsDataURL(file);
  };

  const handleResumeUpload = (e) => {
    const file =
      e.target.files[0];

    if (!file) return;

    setResumeName(file.name);

    const reader =
      new FileReader();

    reader.onload = () => {
      setResumeUrl(
        reader.result
      );

      localStorage.setItem(
        "resumeName",
        file.name
      );

      localStorage.setItem(
        "resumeUrl",
        reader.result
      );
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "name",
      user.name
    );

    localStorage.setItem(
      "email",
      user.email
    );

    alert(
      "Profile Saved Successfully"
    );
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">

      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-lg overflow-hidden">

        {/* Cover Section */}

        <div className="h-40 bg-gradient-to-r from-purple-600 to-indigo-600"></div>

        {/* Profile Section */}

        <div className="px-8 pb-8">

          <div className="flex flex-col items-center -mt-16">

            <img
              src={
                profileImage ||
                "https://i.pravatar.cc/150"
              }
              alt="profile"
              className="
                w-32
                h-32
                rounded-full
                border-4
                border-white
                shadow-lg
                object-cover
              "
            />

            <label
              className="
                mt-3
                bg-purple-600
                text-white
                px-4
                py-2
                rounded-lg
                cursor-pointer
                hover:bg-purple-700
              "
            >
              Change Photo

              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={
                  handleImageUpload
                }
              />
            </label>

            <h2 className="text-3xl font-bold mt-4">
              Student Profile
            </h2>

          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-6"
          >

            <div>

              <label className="font-semibold block mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={user.name}
                onChange={
                  handleChange
                }
                className="
                  w-full
                  border
                  p-3
                  rounded-lg
                  focus:outline-none
                  focus:ring-2
                  focus:ring-purple-500
                "
              />

            </div>

            <div>

              <label className="font-semibold block mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={user.email}
                onChange={
                  handleChange
                }
                className="
                  w-full
                  border
                  p-3
                  rounded-lg
                  focus:outline-none
                  focus:ring-2
                  focus:ring-purple-500
                "
              />

            </div>

            {/* Resume Upload */}

            <div>

              <label className="block text-lg font-semibold mb-3">
                Resume
              </label>

              <label
                className="
                  border-2
                  border-dashed
                  border-purple-400
                  rounded-2xl
                  p-8
                  flex
                  flex-col
                  items-center
                  justify-center
                  cursor-pointer
                  hover:bg-purple-50
                  transition
                "
              >

                <Upload
                  size={40}
                  className="text-purple-600 mb-3"
                />

                <p className="font-semibold">
                  Upload Resume
                </p>

                <p className="text-gray-500 text-sm">
                  PDF / DOC / DOCX
                </p>

                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                  onChange={
                    handleResumeUpload
                  }
                />

              </label>

              {resumeName && (

                <div className="mt-5 bg-gray-100 rounded-xl p-4 flex justify-between items-center">

                  <div className="flex items-center gap-3">

                    <FileText
                      size={24}
                      className="text-purple-600"
                    />

                    <span className="font-medium">
                      {resumeName}
                    </span>

                  </div>

                  <a
                    href={resumeUrl}
                    download={
                      resumeName
                    }
                    className="
                      flex
                      items-center
                      gap-2
                      bg-purple-600
                      text-white
                      px-4
                      py-2
                      rounded-lg
                      hover:bg-purple-700
                    "
                  >
                    <Download
                      size={18}
                    />
                    Download
                  </a>

                </div>

              )}

            </div>

            <button
              type="submit"
              className="
                w-full
                bg-purple-600
                text-white
                py-3
                rounded-lg
                font-semibold
                hover:bg-purple-700
              "
            >
              Save Profile
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}