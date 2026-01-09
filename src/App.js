
import { useState } from 'react';

const AdvancedJobCounter = () => {
  let [jobCount, setJobCount] = useState(5);
  const [environment, setEnvironment] = useState("Production");
  const handleAddJob = () => {
    setJobCount(jobCount+1);
    console.log('Run job', jobCount)
  };

  const handleRemoveJob = () => {
    setJobCount(jobCount-1);
  };

  const handleResetJobs = () => {
    setJobCount(0);
  };

   const handleToggleEnvironment = () => {
   setEnvironment(prev =>
    prev === "Production" ? "UAT" : "Production"
    );
  };

  return (
    <div>
      <h1>Advanced Job Counter</h1>
      <p>Current Jobs: {jobCount} — Environment: {environment}</p>
      <button onClick={handleAddJob}>Add Job:</button>
      <button onClick={handleRemoveJob}>Remove Job:</button>
      <button onClick={handleResetJobs}>Reset Jobs: </button>
      <button onClick={handleToggleEnvironment}>
      Switch to {environment === "Production" ? "UAT" : "Production"}
      </button>
      
  {jobCount <= 5 &&<p>Few jobs available</p>}
  {jobCount === 0 &&<p>No jobs available</p>}
  {jobCount > 5 &&<p>Many jobs available</p>}
    </div>
  );
};

export default AdvancedJobCounter;