// import React, { useEffect, useState } from 'react'
// import Navbar from './shared/Navbar'
// import FilterCard from './FilterCard'
// import Job from './Job';
// import { useSelector } from 'react-redux';
// import { motion } from 'framer-motion';

// const Jobs = () => {
//     const { allJobs, searchedQuery, loading } = useSelector(store => store.job); // Add 'loading' state if available
//     const [filterJobs, setFilterJobs] = useState(allJobs);

//     useEffect(() => {
//         if (searchedQuery) {
//             const filteredJobs = allJobs.filter((job) => {
//                 return job.title.toLowerCase().includes(searchedQuery.toLowerCase()) ||
//                     job.description.toLowerCase().includes(searchedQuery.toLowerCase()) ||
//                     job.location.toLowerCase().includes(searchedQuery.toLowerCase())
//             });
//             setFilterJobs(filteredJobs);
//         } else {
//             setFilterJobs(allJobs);
//         }
//     }, [allJobs, searchedQuery]);

//     if (loading) {
//         return <div className="text-center">Loading...</div>; // Optional loading message if there's a loading state
//     }

//     return (
//         <div>
//             <Navbar />
//             <div className='max-w-7xl mx-auto mt-5'>
//                 <div className='flex gap-5'>
//                     <div className='w-1/5'>
//                         <FilterCard />
//                     </div>
//                     <div className='flex-1 h-[88vh] overflow-y-auto pb-5'>
//                         {
//                             filterJobs.length === 0 ? (
//                                 <div className="text-center text-xl font-semibold">No jobs found. Try adjusting your filters.</div>
//                             ) : (
//                                 <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'>
//                                     {
//                                         filterJobs.map((job) => (
//                                             <motion.div
//                                                 initial={{ opacity: 0, x: 100 }}
//                                                 animate={{ opacity: 1, x: 0 }}
//                                                 exit={{ opacity: 0, x: -100 }}
//                                                 transition={{ duration: 0.3 }}
//                                                 key={job?._id}>
//                                                 <Job job={job} />
//                                             </motion.div>
//                                         ))
//                                     }
//                                 </div>
//                             )
//                         }
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default Jobs;

import React, { useEffect, useState } from 'react';
import Navbar from './shared/Navbar';
import FilterCard from './FilterCard';
import Job from './Job';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';

const Jobs = () => {
  const { allJobs, searchedQuery, loading } = useSelector((store) => store.job);
  const [filterJobs, setFilterJobs] = useState(allJobs);

  useEffect(() => {
  if (searchedQuery) {
    const isSalaryRange = /^\d+-\d+$/.test(searchedQuery); // check if query is like "4-10"

    const filteredJobs = allJobs.filter((job) => {
      if (isSalaryRange) {
        const [min, max] = searchedQuery.split('-').map(Number);
        return job.salary >= min && job.salary <= max;
      }

      return (
        job.title.toLowerCase().includes(searchedQuery.toLowerCase()) ||
        job.description.toLowerCase().includes(searchedQuery.toLowerCase()) ||
        job.location.toLowerCase().includes(searchedQuery.toLowerCase())
      );
    });

    setFilterJobs(filteredJobs);
  } else {
    setFilterJobs(allJobs);
  }
}, [allJobs, searchedQuery]);


  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f9f9f9] text-gray-900">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f9f9f9] text-gray-900">
      <Navbar />
      <div className="max-w-screen-xl mx-auto px-6 py-10">
        <div className="flex gap-6">
          {/* Filter Sidebar */}
          <div className="w-1/4 bg-white p-5 rounded-xl shadow border border-gray-200">
            <FilterCard />
          </div>

          {/* Job Listings */}
          <div className="flex-1 bg-white p-6 rounded-xl shadow border border-gray-200 overflow-y-auto max-h-[80vh]">
            {filterJobs.length === 0 ? (
              <div className="text-center text-lg font-medium text-gray-500 mt-10">
                No jobs found. Try adjusting your filters.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filterJobs.map((job) => (
                  <motion.div
                    key={job?._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Job job={job} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jobs;


