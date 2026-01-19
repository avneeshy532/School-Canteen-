import { createContext, useContext, useState } from "react";
import { snacksData, studentsData } from "../data/dummyData";

const CanteenContext = createContext();

export const useCanteen = () => useContext(CanteenContext);

export const CanteenProvider = ({ children }) => {
  const [snacks, setSnacks] = useState(snacksData);
  const [students, setStudents] = useState(studentsData);

  const createStudent = (name) => {
    const newStudent = {
      id: Date.now(),
      name,
      referralCode: "REF" + Math.floor(1000 + Math.random() * 9000),
      totalSpent: 0,
      orders: []
    };
    setStudents([...students, newStudent]);
  };

  const placeOrder = (studentId, snack, qty) => {
    setStudents(students.map(s => {
      if (s.id === studentId) {
        const amount = snack.price * qty;
        return {
          ...s,
          totalSpent: s.totalSpent + amount,
          orders: [...s.orders, { ...snack, qty, amount }]
        };
      }
      return s;
    }));

    setSnacks(snacks.map(sn =>
      sn.id === snack.id
        ? { ...sn, ordersCount: sn.ordersCount + qty }
        : sn
    ));
  };

  return (
    <CanteenContext.Provider value={{
      snacks,
      students,
      createStudent,
      placeOrder
    }}>
      {children}
    </CanteenContext.Provider>
  );
};
