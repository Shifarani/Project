import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatsCard from "../components/StatsCard";
import ApplicationTable from "../components/ApplicationTable";
import StatusChart from "../components/StatusChart";
import InterviewCard from "../components/InterviewCard";
import ApplicationTrend from "../components/ApplicationTrend";
import { useState } from "react";

import {
  Briefcase,
  FileText,
  Clock3,
  CheckCircle,
} from "lucide-react";

export default function Dashboard() {
  const [searchTerm, setSearchTerm] =
    useState("");
  return (
    <div className="flex min-h-screen bg-[#f5f7fb]">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 ml-52 px-6 py-5">

        {/* Navbar */}
        <Navbar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm} 
        />

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">

          <StatsCard
            title="Total Applications"
            value="24"
            color="text-blue-600"
            icon={<Briefcase size={28} className="text-purple-600" />}
          />

          <StatsCard
            title="Applied"
            value="12"
            color="text-yellow-500"
            icon={<FileText size={28} className="text-purple-600" />}
          />

          <StatsCard
            title="Interview"
            value="6"
            color="text-purple-600"
            icon={<Clock3 size={28} className="text-purple-600" />}
          />

          <StatsCard
            title="Selected"
            value="4"
            color="text-green-600"
            icon={<CheckCircle size={28} className="text-purple-600" />}
          />

        </div>

        {/* Middle Section */}
        <div className="grid lg:grid-cols-3 gap-6 mt-8">
          
          {/* Left Side */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Recent Applications */}
            <ApplicationTable
              searchTerm={searchTerm}
            />
            
            {/* Line Chart */}
            <ApplicationTrend />
          </div>
          
          {/* Right Side */}
          <div className="space-y-6">
            
            {/* Donut Chart */}
            <StatusChart />
            
            {/* Upcoming Interviews */}
            <InterviewCard />
          </div>
        </div>
        
      </div>

    </div>
  );
}