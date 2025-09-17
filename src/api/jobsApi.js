export const jobsCreatedByPromise = (email, accessToken) => {
  return fetch(`https://career-code-server-steel.vercel.app/jobs/applications?email=${email},`, {
    headers: {
      authorization: `Bearer ${accessToken}`,
    },
  }).then((res) => res.json());
};
