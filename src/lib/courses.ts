import algorithms from "@/images/algorithms.webp";
import aws from "@/images/aws.webp";
import c from "@/images/c.webp";
import cpp from "@/images/cpp.webp";
import dataStructures from "@/images/data-structures.webp";
import mysql from "@/images/mysql.webp";
import problemSolving from "@/images/problem-solving.webp";
import python from "@/images/python.webp";
import softwareEngineering from "@/images/software-engineering.webp";

export interface Course {
  id: number;
  name: string;
  description: string;
  /** In US cents, so that sums stay exact. */
  cents: number;
  hours: number;
  image: string;
  /** The course's block in the semester plan. White text must be readable on it. */
  colour: string;
}

export const COURSES: Course[] = [
  {
    id: 1,
    name: "Introduction to C Programming",
    description: "Learn the basics of the C programming language.",
    cents: 4999,
    hours: 5,
    image: c,
    colour: "#3949ab",
  },
  {
    id: 2,
    name: "Introduction to Computer Algorithms",
    description: "Explore fundamental algorithms and data structures.",
    cents: 5999,
    hours: 4,
    image: algorithms,
    colour: "#00707d",
  },
  {
    id: 3,
    name: "Introduction to C++ for DSA",
    description: "Learn C++ for data structures and algorithms.",
    cents: 6999,
    hours: 3,
    image: cpp,
    colour: "#1565c0",
  },
  {
    id: 4,
    name: "Basic Data Structures",
    description: "Learn arrays, linked lists, trees and other essential data structures.",
    cents: 4999,
    hours: 3,
    image: dataStructures,
    colour: "#6a3fa0",
  },
  {
    id: 5,
    name: "Introduction to OOP in Python",
    description: "Discover object-oriented programming using Python.",
    cents: 5999,
    hours: 5,
    image: python,
    colour: "#8a5a00",
  },
  {
    id: 6,
    name: "Software Engineering",
    description: "Learn the principles and practices of software engineering.",
    cents: 7999,
    hours: 5,
    image: softwareEngineering,
    colour: "#2e7031",
  },
  {
    id: 7,
    name: "AWS and Cloud Computing",
    description: "Get to know Amazon Web Services and cloud computing.",
    cents: 8999,
    hours: 2,
    image: aws,
    colour: "#b34700",
  },
  {
    id: 8,
    name: "Database (MySQL)",
    description: "Learn database management using MySQL.",
    cents: 6999,
    hours: 4,
    image: mysql,
    colour: "#37566b",
  },
  {
    id: 9,
    name: "Problem Solving",
    description: "Improve your problem-solving skills in different areas.",
    cents: 4999,
    hours: 3,
    image: problemSolving,
    colour: "#ad1457",
  },
];

export const dollars = (cents: number) => `$${(cents / 100).toFixed(2)}`;
