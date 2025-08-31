import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, getDocs, updateDoc, doc } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyBC-hiDaU0phxgr_4O4QWzB7CYC195ZJcw",
  authDomain: "workshop-manager-f8e6d.firebaseapp.com",
  projectId: "workshop-manager-f8e6d",
  storageBucket: "workshop-manager-f8e6d.firebasestorage.app",
  messagingSenderId: "499337605847",
  appId: "1:499337605847:web:db10de1f90565dd943f692",
  measurementId: "G-0WY8LHLY8J"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Firestore operations
export const addJob = async (job) => {
  const docRef = await addDoc(collection(db, "jobs"), job);
  return docRef.id;
};

export const fetchJobs = async (setJobs) => {
  const snapshot = await getDocs(collection(db, "jobs"));
  const jobsData = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
  setJobs(jobsData);
};

export const updateJob = async (id, updatedFields) => {
  const docRef = doc(db, "jobs", id);
  await updateDoc(docRef, updatedFields);
};