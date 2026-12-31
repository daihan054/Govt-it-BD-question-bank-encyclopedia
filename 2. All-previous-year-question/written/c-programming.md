<!-- TOC START -->
**Table of Contents** — 10 subtopics · 339 questions

- [Basic Programs & Control Statements (144)](#basic-programs--control-statements-144)
- [Output Tracing & Control Flow (65)](#output-tracing--control-flow-65)
- [Recursion & Functions (44)](#recursion--functions-44)
- [Operators, Data Types & Language Concepts (28)](#operators-data-types--language-concepts-28)
- [Flowcharts & Algorithms (23)](#flowcharts--algorithms-23)
- [String Manipulation & Algorithms (17)](#string-manipulation--algorithms-17)
- [Pointers (7)](#pointers-7)
- [Formula-Based Series (Practice) (5)](#formula-based-series-practice-5)
- [File Handling (5)](#file-handling-5)
- [Command Line Arguments & Basic Programs (1)](#command-line-arguments--basic-programs-1)

<!-- TOC END -->

---

# Basic Programs & Control Statements (144)

## 1. Given the following examples, write a program in C, C++, or Java that takes an array of integers as input and determines whether the array is sorted in ascending order, descending order, or is unordered. *[BUET Msc 03.10.2026 CMPCT 1465 (ET: BUET)]*
arr[] = {-3, -2, -1, 0, 1, 2} -> Ascending order
arr[] = {2, 1, 0, -1, -2, -3} -> Descending order
arr[] = {2, 1, -3, 0, -2, -1} -> Unordered

## 2. Write a C program to check the number in EVEN or ODD. *[BCC CA Monitoring System Project 2021 CMPCT 830 (ET: N/A)], [BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*

## 3. When the statement numbered 4,5,6,7 are replaced by *[BREB Assistant Programmer 21.12.2025 BTBX 311-312]*
\{for(S=1,P=-x, I=1; I<a; I++)

P = P\*X\*X-1;

S = S+P/f(I);

What will be the approximation of f(x)? (05) [প্রশ্নটি অসম্পূর্ণ ছিল, প্রশ্নটি নিচের মত হতে পারত] Consider the following C program used to approximate a mathematical function f(x):

\#include <stdio.h>

int f(int n)\{

    int i, fact = 1;

    for(i = 1; i <= n; i++)

        fact = fact \* i;

    return fact;

\}

int main()\{

    float x, S = 1, P = -x;

    int I, a;

    /\* statements numbered 4, 5, 6, 7 \*/

    printf("%f", S);

    return 0;

\}

When the statements numbered 4, 5, 6, and 7 are replaced by:

for (S = 1, P = -x, I = 1; I < a; I++)

\{

    P = P \* x \* x \* (-1);

    S = S + P / f(2 \* I);

\}

What will be the approximation of f(x)?

## 4. Find biggest elements in an array of 10 components. *[BCC Assistant Programmer 18.10.2025 CMPCT 1442 (ET: BCC)]*

## 5. Write a program/code to find the largest number in an array of 10 elements. *[BCC Assistant Programmer/Technical Writer 18.10.2025 BTBX 241]*

## 6. Write a structured program (in C or Python) that takes an integer input n and prints the sum of all even numbers from 1 to n. *[Combined Bank Senior Officer (IT) 17.10.2025 CMPCT 1423 (ET: E-Zone)]*

## 7. Write a function to find minimum number from an array, return minimum value as argument. *[Bangladesh Satellite Company Limited Assistant Engineer (CSE) 23.08.2025 CMPCT 1430 (ET: BUET)]*

## 8. Write a C program that accepts 10 elements in an array and finds the maximum elements from the array. *[BBA Assistant Programmer 12.07.2025 CMPCT 1433 (ET: BUET)]*

## 9. Write a C program to get max element of an array. *[Bangladesh Bridge Authority Assistant Programmer 12.07.2025 BTBX 91 (ET: IBA)]*

## 10. Write a C/Java program to determine if a given year is a leap year nor not. *[DPDC Junior Assistant Manager (JAM) 27.06.2025 CMPCT 1440 (ET: BUET)]*

## 11. (a) Write down a program is any high level language to read an integer and display a pattern like below. For example, if the given integer number is 1234, then the following pattern will be printed. *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Maintenance Engineer 30.05.2025 BTBX 68 (ET: BPSC)]*
1234

 234

  34

   4

## 12. Write down a program is any high level language to read an integer and display a pattern like below. For example, if the given integer number is 1234, then the following pattern will be printed. *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 CMPCT 1354 (ET: N/A)]*
```
1 2 3 4
2 3 4
3 4
4
```

## 13. a) Suppose you are working with an array of size 10. It contains all the numbers from 1 to 10 exactly once in a random order. But accidentally, one of the numbers in the array got replaced by a zero (0). Write a C/C++ programme using functions, to restore the lost number. *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 CMPCT 1343 (ET: N/A)]*

## 14. (a) Difference between a while loop and do-while loop. *[Cadet College (Combined) Lecturer ICT 11.05.2025 CMPCT 1446 (ET: N/A)]*

## 15. Write a C/Java program to check Armstrong number or not. *[BREB Assistant General Manager (IT) 2021 CMPCT 934 (ET: N/A)], [BREB Assistant Programmer (AP) 21.02.2025 CMPCT 1334 (ET: N/A)], [Sonali and Developement Bank Senior Officer (IT) 03.11.2020]*

## 16. Write a program to print the common element between two arrays and the total number of elements found. *[Bangladesh Bank Assistant Director (ICT) 2025 habib collection 1 (ET: N/A)]*

## 17. (b) Print the output: *[Bangladesh Submarine Cables PLC (BSCPLC) Assistant Manager (Engineering) 13.12.2024 CMPCT 433 (ET: BUET)]*
```c
#include<stdio.h>
int main() {
    int a[] = {0,1,2,3,4};
    int b[] = {10,20,30,40,50};
    printf("%d", b[a[2]]);
    return 0;
}
```

## 18. Write a function which receives an array of integers as parameter and print the numbers divisible by 3 in the array. *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 CMPCT 428 (ET: BIBM)]*

## 19. Write a program that take a number as input and output should be sum of digits of that number using python/C also draw its flow chart. *[BKSP Assistant Programmer 13.07.2024 CMPCT 1457 (ET: N/A)]*

## 20. (ক) C ভাষায় ব্যবহৃত বিভিন্ন ধরনের Data Type বর্ণনা করুন। *[18th NTRCA - College Lecturer (ICT) 13.07.2024 CMPCT 407 (ET: N/A)]*

## 21. (খ) একটি ধনাত্মক পূর্ণ সংখ্যার Factorial নির্ণয়ের C program লিখুন। *[18th NTRCA - College Lecturer (ICT) 13.07.2024 CMPCT 408 (ET: N/A)]*

## 22. Given a code with a variable value "a=85" and finds its output a=85
```c
if a>=90 point A;
if a>=80 point B;
if a>=70 point C;
if a>=60 point D;
else print F;
```
*[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 CMPCT 1454 (ET: BUET)]*

## 23. Write a program that takes a single alphanumeric string as input. The string may contain both letters (a-z, A-Z) and digits (0-9). Your task is to calculate and print the sum of all numeric digit characters in the string. *[Jamuna Oil Company Ltd. Junior Officer (MIS & IT) 23.05.2024 CMPCT 438 (ET: JOCL)]*

## 24. Write a C program to find sum of: $X - \frac{X^3}{3!} + \frac{X^5}{5!} - \frac{X^7}{7!} \dots N$ *[PGCB Assistant Engineer (CSE) 17.05.2024 CMPCT 397 (ET: BUET)]*

## 25. Write a program in any language to find the sum of rows and columns of a m \times n matrix, where m and n is taken input from the user. Give the output in the following format:
   **Sample Input matrix:**
```
1 3 4 2
2 4 5 3
3 2 2 1
```
   **Sample Output:**
```
1 3 4 2 10
2 4 5 3 14
3 2 2 1 8
```
   *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 331 (ET: BIBM)]*

## 26. Write a program in any language to find the prime numbers between 1.......n, where n is taken as user input.
   **Sample input:**
   **Enter value of n: 20**
   **Sample Output:**
   **Prime Numbers: 2, 3, 5, 7, 11, 13, 17, 19** *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 332 (ET: BIBM)]*

## 27. Write a C program find prime number 1 to n. *[NSDA Assistant Maintenance Engineer 11.05.2024 CMPCT 384 (ET: N/A)]*

## 28. Write a C program: ax^2+bx+c=0 *[BPDB Assistant Engineer (CSE) 10.05.2024 CMPCT 390 (ET: BUET)]*

## 29. Write a program for login using database in PHP. Use various parameters (username, hostname, database name and database user) *[Financial Reporting Council Bangladesh Junior IT Manager 10.05.2024 CMPCT 403 (ET: FRCB)]*

## 30. Write a program that takes two inputs, n and k, where n>k. The program should prompt the user to enter n numbers of data and then return the k^\\text\{th\} smallest data. *[BR-Powergen Assistant Engineer 29.03.2024 BTBX 384-385 (ET: BUET)]*

## 31. Find the output from the following: take input and looks the output:
   **Suppose Input: 6789; Output: 9876** *[BGDCL Assistant Manager (CSE) 15.03.2024 CMPCT 379 (ET: BUET)]*

## 32. Answer the following Questions *[NSDA Programmer 10.03.2024 BTBX 375 (ET: NSDA)]*
a) What is call by reference? b) Write a program that indicate the example of reference.

## 33. Write a program from the following series: $e^x = 1 + \frac{x}{1} + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots$ *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 CMPCT 316 (ET: N/A)]*

## 34. Write a code to print the following pattern. You can use C/Java as programming language. *[Combined Bank Assistant Programmer 15.02.2024 BTBX 353 (ET: ANZA)]*
1

01

101

## 35. Write a Program Prime number print from 1 to n. *[Combined Bank Assistant Programmer 09.02.2024 CMPCT 294 (ET: BIBM)]*

## 36. Write a Program Floyds triangle n=5
```text
1
01
101
0101
10101
```
*[Combined Bank Assistant Programmer 09.02.2024 CMPCT 295 (ET: BIBM)]*

## 37. Write a C Program Find sum of the series: 1+2+4+7+11+..........+N *[Combined Bank Assistant Programmer 09.02.2024 CMPCT 295 (ET: BIBM)]*

## 38. (b) What are the rules for calculating the n-th Fibonacci number, and what is the recurrence relation that defines this sequence? *[BPSC Assistant Maintenance Engineer 09.02.2024 BTBX 339 (ET: BPSC)]*

## 39. Write a program that read n number string and print these strings in ascending order. *[Bangladesh Planning Commission Assistant Programmer 03.02.2024 BTBX 326 (ET: BPSC)]*

## 40. Salary Range and Tax Calculation are given:

| Salary Range | Tax |
|---|---|
| 0-250000 | 0 |
| 250001-5000000 | 10% |
| 500001-100000 | 20% |
| >10,00000 | 30% |

   * **a. Write a program using any language to the calculate the total tax of employee.** *[NWPGCL Assistant Manager (ICT) 12.01.2024 CMPCT 290 (ET: BUET)]*
   * **b. From the three employee salary find the highest tax paying employee.** *[NWPGCL Assistant Manager (ICT) 12.01.2024 CMPCT 290 (ET: BUET)]*

## 41. Find the output of the following program including time and space complexity. *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 CMPCT 542 (ET: MIST)]*
```cpp
#include<iostream>
int main(){
int n;
std::cout <<"Enter the number of terms for the fibonacci series: ";
std::cin >> n;
int first = 0, second =1;
if (n>=1){
std::cout <<"Fibonacci Series:"<< first;
if(n>=2){
std::cout<< second;
}
for(int i=2;i<n ;i++){
int next = first + second;
std::cout<<","<<next;
first = second;
second = next;
}
}
std::cout<<std::endl;
return 0;
}
```

## 42. Write a C Program to delete duplicate element from array. *[BEPZA Programmer 03.11.2023 CMPCT 561 (ET: N/A)]*

## 43. Write a C code that show factorial of a number. *[BITAC Assistant Programmer 27.10.2023 CMPCT 561 (ET: BUTEX)]*

## 44. Write a program for following sequence and analyze complexity of the program *[Sonali & Janata Bank Officer (IT) 14.10.2023 CMPCT 522 (ET: MIST)]*

## 45. Write a program in any language that takes two matrices A and B as inputs ensure your code handles matrices of different dimensions—
   **A) Find matrices C that is multiplication A and B.**
   **B) Find average in A and B.**
   **C) Max from matrices C** *[Combined Bank Senior Officer (IT) 13.10.2023 CMPCT 515 (ET: MIST)]*

## 46. Write a C/C++ program to count the prime number up to N. *[Sheikh Kamal IT Training & Incubation Center Assistant Programmer/Instructor 04.08.2023 CMPCT 599 (ET: N/A)]*

## 47. Write a C/C++ program for check out a leap year program. *[Sheikh Kamal IT Training & Incubation Center Assistant Programmer/Instructor 04.08.2023 CMPCT 599 (ET: N/A)]*

## 48. Write a function to find the smallest element from an array. *[Combined Bank Assistant Programmer 09.06.2023 CMPCT 492 (ET: N/A)]*

## 49. Write a program swap two numbers without using 3rd variable. *[WZPGCL Assistant Engineer (CSE) 27.05.2023 CMPCT 501 (ET: N/A)]*

## 50. Write a program find prime number between 1 to 100? *[NPCBL Executive Trainee (Software) 26.05.2023 CMPCT 499 (ET: IBA)]*

## 51. Write a Program: *[Sheikh Hasina National Institute of Youth Development Instructor ICT 20.05.2023 CMPCT 506 (ET: N/A)]*
   a) **Sample Output:**
   ```text
   1
   1 2
   1 2 3
   ```
   b) **Sample Output:**
   ```text
   Start
   Start
   Start
   Start
   ```

## 52. Write a Program: *[DESCO Assistant Engineer 20.05.2023 CMPCT 579 (ET: DESCO)]*
   **a) Sample Output:**
   ```text
   1
   1 2
   1 2 3
   1 2 3 4
   ```
   **b) Write a C or C++ Program to print an array of five fruits.**

## 53. Write a function int equilibrium (int[] arr, int n); that given a sequence arr[] of size n, returns an equilibrium index (if any) or -1 if no equilibrium indexes exist. The equilibrium index of an array is an index such that the sum of elements at lower indexes is equal to the sum of elements at higher indexes. Foe example: *[BPDB Assistant Engineer (CSE) 24.02.2023 CMPCT 455 (ET: BUET)]*
   **Input: A[] = {-7, 1, 5, 2, -4, 3, 0}**
   **Output: 3**
   **3 is an equilibrium index, because: A[0] + A[1] + A[2] = A[4] + A[5] + A[6]**
   **Input: A[] = {1, 2, 3}**
   **Output: -1**

## 54. Write a C program to print the following pattern:
```text
0
010
01010

```
*[BIWTA Assistant Engineer (CSE) 24.02.2023 CMPCT 457 (ET: BUET)]*

## 55. Given two integers A and B as input write a program to compute the least common multiple of A and B. *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 436 (ET: BIBM)]*

## 56. Find the output from this code- *[Sylhet Gas Field Limited (SGFL) Assistant Engineer (IT) 2023 CMPCT 590 (ET: BUET)]*
```c
#include <stdio.h>
void PrintArray(int num[], int n) {
    int i;
    for(i=0;i<n;i++)
    {
        printf("%d", num[i]);
    }
    printf("\n");
}
void FunctionArray(int num[], int n) {
    int i, j, key;
    for (i=1;i<n;i++)
    {
        key=num[i];
        j--;
        while(j>=0 && j<=n){
            num[j] = num[j+1];
            key=num[j];
        }
        num[i-1]=key;
        PrintArray(num,n);
    }}
int main() {
    int num[]={11,2,3,4,5};
    PrintArray(num,5);
    FunctionArray(num,5);
    return 0;
}
```

## 57. Write a C program sum of 1 to 100. *[Mongla Port Authority Assistant Programmer 2023 CMPCT 571 (ET: N/A)]*

## 58. Suppose you have an array. The array contains elements from 0 to 10. This array also contains 0. To replace these 0s, write a program in C/C++ language. *[BTCL Assistant Manager (Technical) 2023 CMPCT 593 (ET: BUET)]*

## 59. (খ) এমন একটি C program লিখুন যা একটি array তৈরি করে কতগুলো ডেটা রাখবে, তারপর ফলাফল হিসেবে ডেটাগুলোকে বিপরীত দিক থেকে print করবে। *[17th NTRCA Lecturer (ICT) (CSE): 2023 CMPCT 600 (ET: N/A)]*

## 60. (খ) প্রথম দশটি Fibonacci number প্রদর্শনের জন্য একটি C program লিখুন। *[17th NTRCA Lecturer (ICT) (CSE): 2023 CMPCT 601 (ET: N/A)]*

## 61. Write a program to find this is Leap year or not, using function. *[BKSP Assistant Programmer 03.12.2022 CMPCT 729 (ET: N/A)]*

## 62. Write down a function int reverse (int n) that takes a positive integer as input parameter and returns the reverse of the given integer. For example, if input integer N=2579, then reversed output is= 9752 *[BDCCL Assistant Manager (Cloud) 14.10.2022 CMPCT 748 (ET: N/A)]*

## 63. Consider int num[20][4] holds the marks of four class test(CT) of a class of 20 students. Write a program to find out the sum of best three CT marks for each student. *[BDCCL Assistant Manager (Cloud) 14.10.2022 CMPCT 748 (ET: N/A)]*

## 64. ইউজার হতে 10 টি integer data input করে যে data গুলো 5 দ্বারা বিভাজ্য তাদের গড় মান নির্ণয় এর একটি program লিখুন। *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 CMPCT 698 (ET: DPI)]*

## 65. Write a C program: x - \frac{x^3}{3} + \frac{x^5}{5} - \dots *[MGMCL Assistant Manager (ICT) 20.05.2022 CMPCT 650 (ET: BUET)]*

## 66. C program to find sum of odd numbers from 1 to n. *[NSDA Assistant Programmer 04.03.2022 CMPCT 656 (ET: N/A)]*

## 67. Determine whwther a given number is prime or not? *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 CMPCT 682 (ET: N/A)]*

## 68. Find the most significant number in an array of N elements. *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 CMPCT 683 (ET: N/A)]*

## 69. Determine even or odd numbers. *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 CMPCT 684 (ET: N/A)]*

## 70. Print the following matrix using for loop. *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 CMPCT 682 (ET: N/A)]*
```text
1
22
333
4444
55555
```

## 71. Write a function in C/C++ that return kth largest number of an array. The function has three parameters array_name, size, k. *[EGCB Assistant Engineer (CSE) 2022 CMPCT 714 (ET: BUET)]*

## 72. Write a C/C++ program to find out the prime from 1 to N. *[Telephone Shilpa Sangstha Ltd. (TSS) Assistant Programmer 2022 CMPCT 718 (ET: N/A)]*

## 73. Write a C/C++ program to find the reverse number of a number. *[CAAB Programmer 2022 CMPCT 721 (ET: N/A)]*

## 74. Write a C/C++ program to find the HCF. *[CAAB Programmer 2022 CMPCT 721 (ET: N/A)]*

## 75. Write a C/C++ program to find the sum of digits. *[CAAB Assistant Programmer (AP) 2022 CMPCT 725 (ET: N/A)]*

## 76. Write a C program using array, here N is the number of total students. Take the input and find the average marks. Find out the students who got the above marks or low marks according to average marks. *[BOF Assistant Programmer 2022 CMPCT 732 (ET: MIST)]*

## 77. (b) Write down a program to find sum of diagonal elements of a two dimensional matrix. *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 CMPCT 895 (ET: N/A)]*

## 78. (a) Write down a function in C Programming language, that will take an n\times n matrix as parameter and the dimension n as another parameter, then compute the sum of main diagonal elements of the matrix. *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 CMPCT 884 (ET: N/A)]*

## 79. Write a programme in C/C++/Java what finds sum of digits of a number until sum becomes single digit, simple input/output is: Input: 12345 Output: 6 *[RAKUB Programmer (PO) 12.10.2021 CMPCT 844 (ET: N/A)], [Sonali Bank Ltd. Officer IT 2021 CMPCT 908 (ET: N/A)], [Combined Bank ( Sonali, Janata, RAKUB) Senior Officer (IT) 2020]*

## 80. Pattern this print using C++ program- *[PGCB Assistant Engineer (CSE) 30.09.2021 CMPCT 862 (ET: BUET)]*
```text
1 2 3 4 5
1 2 3 4
1 2 3
1 2
1
```

## 81. (ক) নিচের সিরিজ টি ক্যালকুলেটর এবং প্রিন্ট করার জন্য একটি C Program লিখুন। 1 + 2 + 3 + \dots + 100 *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 CMPCT 776 (ET: N/A)]*

## 82. (খ) তোমার ক্লাসের ছাত্রদের তালিকা Sort করার জন্য একটি C Program লিখ। *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 CMPCT 776 (ET: N/A)]*

## 83. (b) Write a program in C/C++/Java to identify the largest number of given 3 numbers. *[BPSC Workshop Maintenance Engineer (CSE) 2021 CMPCT 791 (ET: N/A)]*

## 84. (b) Write down a program in C language that will find the maximum of four integer gives as inputs. *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 CMPCT 804 (ET: N/A)]*

## 85. We are given an array of integers and a range, we need to find whether the subarray which falls in this range has values in the form of a mountain or not. All values of the subarray are said to be in the form of a mountain if either all values are increasing or decreasing or first increasing and then decreasing. Write a C/C++ Program that shows input is a Mountain sequence or Not Mountain sequence. *[6 Banks & Financial Institutions Assistant Programmer 2021 CMPCT 833 (ET: N/A)]*

## 86. (i) Write a C/C++ program up to series n: \frac{1}{2\times 3} + \frac{2}{3\times 4} + \frac{3}{4\times 5} \dots\dots\dots\dots\dots *[NESCO Assistant Manager (ICT) 2021 CMPCT 907 (ET: BUET)]*

## 87. Write a C program to compute the perimeter and area of a circle with a given radius. *[Sonali Bank Ltd. Officer IT 2021 CMPCT 909-910 (ET: N/A)]*

## 88. A হলো মিটার নং, B হলো ব্যবহৃত ইউনিট। 300 ইউনিটের বেশী তাদের মিটার নং এবং ইউনিটের যোগফল বের কর। *[NESCO Junior Assistant Manager (ICT) 2021 CMPCT 912 (ET: BUET)]*

## 89. Write the code for second highest maximum from given three number in c/c++. *[BOF Assistant Engineer (EEE/ME/CSE) 2021 CMPCT 920-921 (ET: N/A)]*

## 90. Write a simple output C program to check odd-even number. *[BMA Signal Assistant Engineer (Computer) 2021 CMPCT 932 (ET: BUET)]*

## 91. Write a C program for prime numbers between 1 to N. *[BMA Signal Assistant Engineer (Computer) 2021 CMPCT 932 (ET: BUET)]*

## 92. Write a program for the following series: 1^2+2^2+3^2+4^2+\dots\dots\dots\dots+N^2 *[BREB Junior Assistant Manager (ICT) 2021 CMPCT 948 (ET: N/A)]*

## 93. (i) Formatted Input/Output Statement কাকে বলে? Key-Board থেকে কিভাবে input নেয়া যায়? %d এর অর্থ কী? *[BPSC Assistant Network Engineer 2020 CMPCT 954-955 (ET: N/A)]*

## 94. (ii) if......else statement এর format লিখ। 1+3+5+7+\dots+n সিরিজটির যোগফল নির্ণয়ের জন্য C-language এ একটি প্রোগ্রাম লিখ। *[BPSC Assistant Network Engineer 2020 CMPCT 955 (ET: N/A)]*

## 95. An employee’s total weekly pay is calculated by multiplying the hourly wage and number of regular hours plus any overtime pays which in turn is calculated as total overtime hours multiplied by 1.5 times the hourly wage. Write a program that takes as inputs the hourly wage, total regular hours, and total overtime hours and prints an employee’s total weekly pay. *[Sonali & Janata Bank Officer (IT) 2020 CMPCT 985 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*

## 96. Write a C program: 1+2^n+3^n+4^n+\dots\dots\dots\dots+n^n (where n>0). *[NACTAR Assistant Instructor (ICT) 2020 CMPCT 990-991 (ET: N/A)]*

## 97. X is an integer stream of N numbers. You have to select 2 data P and Q such that A <= (P+Q) <= B. Write an algorithm / pseudo code/ C program how many ways you can select P & Q. The time complexity must be n log n. *[Combined 4 Banks Assistant Programmer 2020 CMPCT 1005-1006 (ET: DU)]*

## 98. Write a code in C/C++ that will output the 2nd largest number. (If N>=1) *[Combined 4 Banks Assistant Programmer 2020 CMPCT 1008-1009 (ET: DU)]*

## 99. 0 থেকে n সংখ্যক পর্যন্ত Fibonacci Series লেখার জন্য প্রোগ্রাম লিখুন। *[NWPGCL Assistant Manager(ICT) 2020 CMPCT 1040-1041 (ET: DPI)]*

## 100. Write a program in C to find the sum of following series: $1^2+2^2+3^2+\dots\dots\dots\dots+n^2$ *[Bangladesh Competition Commission Programmer 2019 CMPCT 1061 (ET: DU)]*

## 101. A prim number is a number that is evenly divided by only 1 and itself. Write a program to your favorite language to print the first 100 prime numbers. *[Bangladesh Competition Commission Programmer 2019 CMPCT 1062 (ET: DU)]*

## 102. (গ) Array processor কী? $1+\frac{1}{2}+\frac{1}{3}+\dots\dots\dots\dots+\frac{1}{N}$ ধারাটির যোগফল নির্ণয়ের জন্য C ভাষায় একটি প্রোগ্রাম লিখুন। *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1072-1073 (ET: N/A)]*

## 103. (ক) একটি Array তে পাঁচটি সংখ্যা Input হিসেবে নিয়ে তাদের গড় বের করার জন্য C প্রোগ্রামিং ল্যাঙ্গুয়েজে কোড লিখুন। *[16th NTRCA Lecturer (ICT) (ICT): 2019 CMPCT 1082-1083 (ET: N/A)]*

## 104. (খ) $ax^2+bx+c=0$ সমীকরণটির x চলকের মান নির্ণয়ের জন্য C প্রোগ্রামিং ল্যাঙ্গুয়েজে একটি কোড লিখুন। *[16th NTRCA Lecturer (ICT) (ICT): 2019 CMPCT 1084-1085 (ET: N/A)]*

## 105. What is the equivalant code of the following statement in while loop format? *[Sonali & Janata Bank Officer (IT/ICT) 2019 CMPCT 1107 (ET: AUST)]*
```c
for(a=1; a<=100; a++)
    printf("%d\n", a*a);
```

## 106. (a) Write a Java/C program to find the sum of the following series? $\frac{1}{1!} + \frac{2}{2!} + \frac{3}{3!} + \dots\dots\dots\dots + \frac{N}{N!}$ *[BPSC Assistant Programmer (ICT) 2019 CMPCT 1139 (ET: N/A)]*

## 107. একটি ৯ ধার বিশিষ্ট বহুভুজের প্রতিটির ধার সমান। উক্ত বহুভুজের অভ্যন্তরীণ কোন ডিগ্রিতে প্রকাশের C Program লিখুন। *[NPCBL Junior Technical Engineer 2019 CMPCT 1148 (ET: BUET)]*

## 108. Write a program to find the GCD using C/C++. *[NWPGCL Assistant Engineer (CSE) 2019 CMPCT 1153 (ET: RUET)]*

## 109. Write a c program to find max price from 20 items. *[Bangladesh Bank Assistant Programmer 2019 CMPCT 1155 (ET: DU)]*

## 110. Write a program to calculate GPA, Avg and total marks. *[Probashi Kallyan Bank Programmer 2019 CMPCT 1158 (ET: AUST)]*

## 111. Write a program of find Prime number in 1 to 100 number. (Using any language) *[BCC-4TDC Assistant Programmer 2019 CMPCT 1161 (ET: BCC)]*

## 112. Write a program of find max from 20 item price. (Using any language) *[BCC-4TDC Assistant Programmer 2019 CMPCT 1161 (ET: BCC)]*

## 113. Write program for following pattern: *[BCC-4TDC Assistant Programmer 2019 CMPCT 1161 (ET: BCC)]*
```text
12345
1234
123
12
1
```

## 114. Find the sum of the series: $1 + \frac{1}{2} + \frac{1}{3} + \dots\dots\dots\dots + \frac{1}{n}$ *[Uttara Bank Assistant Programmer 2019 habib collection 13 (ET: N/A)]*

## 115. Find the sum of the series: $1^2 - 2^2 + 3^2 - 4^2 + 5^2 - \dots\dots\dots\dots \pm n^2$ *[Bangladesh Competition Commission Programmer 2019 habib collection 13, 19 (ET: N/A)]*

## 116. Write a c program to verify a perfect number. Perfect number is a positive integer which is equal to the sum of its proper positive divisors. *[Bangladesh Water Development Board Assistant Programmer 2018 CMPCT 1190 (ET: N/A)]*

## 117. Write a program check a number is prime or not prime. *[Jiban Bima Corporation Assistant Programmer 2018 CMPCT 1211-1212 (ET: N/A)]*

## 118. Suppose an array is {4,5,6,7}. Write a C program that will output like {4,5}, {4,6}, {4,7}, {5,6}, {5,7}, {6,7}. *[NWPGCL Assistant Engineer (CSE) 2018 CMPCT 1212-1213 (ET: N/A)]*

## 119. Find the number of occurrences of a digit in a number. *[Dutch-Bangla Bank Limited 2018 habib collection 15 (ET: N/A)]*

## 120. Evaluate the series: $1\times3 + 2\times5 + 3\times7 + \dots\dots\dots\dots + n\times(2n+1)$ *[Dutch-Bangla Bank Limited 2018 habib collection 16 (ET: N/A)]*

## 121. Write a program using any programming language that reads five numbers from keyboard and display the smaller, larger and average of those numbers. *[Bangladesh Development Bank Senior Officer (IT) 2017 CMPCT 1217-1218 (ET: N/A)]*

## 122. Write a program to read the coordinates of the end points of a line and to find its length. *[Multiple Ministry Assistant Programmer 2017 CMPCT 1231 (ET: N/A)]*

## 123. Write a program in C++ to calculate the sum of the series: $1+(1+2)+(1+2+3)+\dots\dots+(1+2+\dots\dots+n)$. *[Multiple Ministry Assistant Programmer 2017 CMPCT 1232 (ET: N/A)]*

## 124. Write a program to find out the minimum number from a series. *[BTCL Assistant Manager (Technical) 2017 CMPCT 1254 (ET: N/A)], [BTCL Assistant Engineer (CSE) 10.01.2017]*

## 125. Find the smallest and second smallest elements in an array. *[BTCL Assistant Engineer (CSE) 10.01.2017]*

## 126. Write a C program to reverse an integer number. *[BCC Assistant Programmer 2017 CMPCT 1256-1257 (ET: N/A)]*

## 127. Write a C program to acending (A-Z) using selection sort. *[BCC Assistant Programmer 2017 CMPCT 1257 (ET: N/A)]*

## 128. Write a structured program to display Fibonacci series up to 100 Numbers. *[Bangladesh Bank Assistant Programmer 2016 CMPCT 1265 (ET: N/A)]*

## 129. Write a program in any language to find out maximum among three numbers. *[DESCO Assistant Engineer (CSE) 2016 CMPCT 1267 (ET: N/A)]*

**Write a program to find the summation and average of an integer and float number.** *[BPSC Assistant Maintenance Engineer 25.04.2025 BTBX 43 (ET: BPSC)]*

**Write a code to reverse a string.** *[BPSC Assistant Maintenance Engineer 25.04.2025 BTBX 43-44 (ET: BPSC)]*

**Write a code to print the following pattern.** *[BPSC Assistant Maintenance Engineer 25.04.2025 BTBX 44 (ET: BPSC)]*
1

1 2

1 2 3

1 2 3 4

1 2 3 4 5

## 130. Write a program (in C or any language) to find the sum of even numbers from 1 to n. *[Senior Officer (IT) 17.10.2015 BTBX 221]*

## 131. Write a C program that performs this matrices problem. Calculate and display the sum of the elements on the main diagonal and the sum of the elements on the anti-diagonal of the product matrix. *[CMPCT 520]*

## 132. Array - Reverse the whole array. *[Huo Academy Coding Practice Set habib collection 48 (ET: N/A)]*

## 133. Array - Frequency count of elements. *[Huo Academy Coding Practice Set habib collection 49 (ET: N/A)]*

## 134. Matrix - Sum of two matrices. *[Huo Academy Coding Practice Set habib collection 52 (ET: N/A)]*

## 135. Matrix - Find the transpose. *[Huo Academy Coding Practice Set habib collection 54 (ET: N/A)]*

## 136. Matrix - Check identity matrix. *[Huo Academy Coding Practice Set habib collection 56 (ET: N/A)]*

## 137. Write a C Program to generate the Fibonacci series n number of times. *[Dutch Bangla Bank MTO Card Operation 16.02.2024 (ET: BUET)]*

## 138. Write a program that take input an array with positive and negative number and rearrange this with positive to negative. *[Dutch Bangla Bank MTO Card Operation 16.02.2024 (ET: BUET)]*

## 139. 4. (a) নিচের সি কোডটিকে মডিফাই করুন যাতে করে ট্রাএংলে আকারে আউটপুট দেখায়ঃ *[EGCB Sub-Assistant Engineer (ICT) 2022 (ET: BUET)]*

```c
int main()
    {
        int i, j, k;
        for(i=1; i<=5; i++)
            for(j=1; j<=5; j++)
                printf("- ");
            for(k=1; k<=i; k++)
                printf("* ");
        return 0;
    }
```

## 140. library function use না করে তিনটি সংখ্যার মধ্যে দ্বিতীয় বৃহত্তম সংখ্যা নির্ণয়ের একটি জাভা প্রোগ্রাম লিখ। *[Jalalabad Gas Transmission and Distribution System Ltd Sub Assistant Engineer (Computer) 17.09.2021 (ET: BUET)]*

## 141. ২. N সংখ্যাটি Prime number কিনা যাচাই করার জন্য একটি Program (any Language) লিখ। *[Bakhrabad Gas Distribution Company Limited Sub Assistant Engineer (CSE) 19.11.2021 (ET: BUET)]*

## 142. ৫. (খ) সি প্রোগ্রামিং ভাষায় 1 থেকে N-তম সংখ্যার যোগফল বের করার জন্য একটি প্রোগ্রাম লিখুন। ৫ *[15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

## 143. 3. Suppose you have purchased a book from a book fair. The value of the book(i.e the amount you have to pay) will be calculated on the basis of the following criteria: *[Ministry of Food Database Manager 29.11.2022 (ET: BPSC)]*

(i) 20% discount if the price of the book is above 1500.
(ii) 20% discount if the price of the book is in between 1000-1500.
(iii) 10% discount if the price of the book is in between 500-999.
(iv) No discount if the price of the book is less than 500.
Write a C/Java program to calculate the price of a given book. 10

## 144. Write a program that takes input for date, month, and year, and verifies if the given date is valid. If valid, display "Valid Date", otherwise display "Invalid Date". Also, explain how leap years are handled in your program. *[Dutch Bangla Bank MTO Card Operation 16.02.2024 (ET: BUET)]*

# Output Tracing & Control Flow (65)

## 1. C output problem. *[DPDC Assistant Engineer (CSE) 17.10.2025 CMPCT 1453 (ET: N/A)]*

## 2. What will be the output of following program?
```c
#include <stdio.h>
int main() {
    int i=-1, j=-1, k=0, l=2, m;
    m= i++ && j++ && k++ || l++;
    printf("%d %d %d %d %d", i, j, k, l, m);
    return 0;
}

```
*[Dhaka WASA Assistant Maintenance Engineer (Network) 04.07.2025 CMPCT 1438 (ET: BUET)]*

## 3. (b) Find out the output of this program.
```c
for (int i= 5; i>=1; i--) {
    for (int j=1; j<=i; j++) {
        printf("%3d", j);
    }
}

```
*[Cadet College (Combined) Lecturer ICT 11.05.2025 CMPCT 1444 (ET: N/A)]*

## 4. Find the output of the following program: *[BREB Assistant Programmer (AP) 21.02.2025 CMPCT 1334 (ET: N/A)]*
A)
```c
char str[20] = "Development";
str[5] = '\0';
int len = strlen(str);
printf("%s", str);

```
B)
```c
int main() {
    int i = 2, j = 2;
    while (i?--i:j++)
        printf("%d", i);
    return 0;
}

```

## 5. Output problem: *[BREB Assistant Programmer 18.02.2023 CMPCT 470 (ET: N/A)]*
```c
#include<stdio.h>
int main() {
int i=1,j=1, k=1;

cout<<++i || ++j && ++ km 101

cout<<i<<j<<k;

return 0;
}
```

## 6. Output problem: *[BREB Assistant Programmer 18.02.2023 (ET: N/A)]*
```c
#include<stdio.h>

int main() {

float p=10.5;

int a=5*p +5.0;

printf("%d", a);

return 0;
}
```

## 7. Explain following program while part in step for the input 1221 and 3456 and also write the output of the program. (সম্পূর্ণ প্রশ্ন সংগ্রহ করা সম্ভব হয় নি!!) *[BAPEX Assistant General Manager (ICT) 20.01.2023 CMPCT 463 (ET: BUET)]*

## 8. Write the function for which the output is 1 for that input. *[BAPEX Assistant General Manager (ICT) 20.01.2023 CMPCT 463 (ET: BUET)]*

## 9. In the below C code. Write the Output on below table based on code and left side. And also explain the line 7-11 in below code.
```c
#include <stdio.h>
int main() {
    int n, reversed = 0, remainder, original;
    printf("Enter an integer: ");
    scanf("%d", &n);
    original = n;
    while (n!= 0) {
        remainder = n % 10;
        reversed = reversed * 10 + remainder;
        n /= 10;
    }
    if (original == reversed)
        printf("%d is a palindrome.", original);

```
*[BAPEX Assistant General Manager (ICT) 20.01.2023 CMPCT 464 (ET: BUET)]*

## 10. C programming output problem. *[Teletalk Assistant Manager (IT) 2023 CMPCT 468 (ET: N/A)]*

## 11. Output programs: *[BOF Assistant Programmer 2022 CMPCT 733 (ET: MIST)], [Water Supply and Sewerage Authority (WASA); Assistant Programmer 25.11.2022 CMPCT 763 (ET: N/A)]*
```c
#include <stdio.h>
int fun(int n) {
    if (n == 4)
        return n;
    else
        return 2 * fun(n + 1);
}
int main() {
    printf("%d", fun(2));
    return 0;
}
```

## 12. Find the output of the following program: *[DESCO Assistant Engineer (CSE) 10.09.2022 CMPCT 699 (ET: BUET)]*
```c
#include<stdio.h>
int main() {
    int a=10, b=25;
    a = b++ + a++;
    b = ++b + ++a;
    printf("%d %d\n", a, b);
    return 0;
}
```

## 13. Find the output of the following program: *[DESCO Assistant Engineer (CSE) 10.09.2022 CMPCT 699 (ET: BUET)]*
```c
#include<stdio.h>
int main() {
    int a=2, b=5, c;
    c = a++ + b;
    printf("%d %d %d", a, b, c);
    return 0;
}
```

## 14. Output Tracing: *[NSDA Assistant Programmer 04.03.2022 CMPCT 657 (ET: N/A)]*
A)
```c
char str[20] = "Development";
str[5] = '\0';
int len = strlen(str);
printf("%s", str);
```
B)
```c
int i;
for (i=0; i<9; i++) {
    if(i==5) continue;
    printf ("%d\n", i);
}
```

## 15. What is the output of code snippet? *[BICIC Assistant Programmer 2022 CMPCT 631 (ET: BUET)]*

## 16. নিচের পাইথন program এর Output বের কর: *[BTCL Junior Assistant Manager 2022 CMPCT 641 (ET: BUET)]*
```python
def main():
    x, y = 8, 4
    if(x < y):
        st= "x is less than y"
    else:
        st= "x is greater than y"
    print (st)
if __name__ == "__main__":
    main()
```

## 17. What will be the output of the program? *[Telephone Shilpa Sangstha Ltd. (TSS) Assistant Programmer 2022 CMPCT 717 (ET: N/A)]*
```c
#include<stdio.h>
void main() {
    int a[5]={5,1,15,20,25};
    int i,j,m;
    i=++a[1];
    j=a[1]++;
    m=a[i++];
    printf("%d, %d, %d",i,j,m);
}
```

## 18. What is the output of the following code? *[NWPGCL Junior Assistant Manager (IT) 2022 CMPCT 731 (ET: N/A)]*
```c
#include <stdio.h>
int isLeapYear(int year);
int main() {
    int a = 1;
    printf("%d %d %d", ++a, a, a++);
    return 0;
}
```

## 19. Write down the output from following statement: *[Pubali Bank Limited; Assistant Engineer (SD) 2022 CMPCT 758 (ET: N/A)]*
```c
#include <stdio.h>
#define x 9+2/4*3-2*4+(5-4)*3
void main() {
    int i,y;
    y=6+3*3/5;
    i=x*x+y;
    printf("%d", i);
}
```

## 20. Output of the following program: *[NWPGCL Assistant Engineer (IT) 03.12.2021 CMPCT 878-879 (ET: BUET)]*
```c
#include<stdio.h>
void func(int arr[], int n) {
    int i,j;
    for(i=0; i<n; i++) {
        for(j=0; j<n-i-1; j++) {
            if(arr[j]>arr[j+1]) {
                int temp;
                temp=arr[j];
                arr[j]= arr[j+1];
                arr[j+1] = temp;
            }
        }
    }
}
int main () {
    int arr[]={39,22,11,34};
    int n,i;
    n=sizeof(arr)/sizeof(arr[0]);
    func(arr,n);
    for(i=0;i<n;i++) {
        printf("%d " ,arr[i]);
    }
    return 0;
}
```

## 21. Find the output of following program: *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 CMPCT 875 (ET: BUET)]*
```c
int i, j, p, sum;
sum=0;
for(i=-1,p=0; i<=10; i=i+2) {
    p=i*i;
    if(i>5)
        break;
    sum=sum+ (i+p);
    printf("i=%d, p=%d, sum=%d\n",i, p, sum);
}
printf("\n Outsite Loop, i=%d, p=%d, sum=%d\n", i, p, sum);
return 0;
```

## 22. Output of the following program: *[APSCL Assistant Engineer (ICT/MIS) 12.11.2021 CMPCT 868 (ET: BUET)]*
```c
#include<stdio.h>
int recursion(int x) {
    int static y=0;
    if(x<=0)
        return 1;
    y=y+x;
    printf("%d\n", y);
    return recursion(x-2)+recursion(x-3);
}
int main() {
    int result;
    result = recursion(5);
    printf("%d\n", result);
    return 0;
}
```

## 23. Find out program output of f(\text{arr}, 2), f(\text{arr}, 3), f(\text{arr}, 5), f(\text{arr}, 8). \text{arr}[] = [0, 1, 1, 0, 1, 1, 0, 1] *[JGTDSL Assistant Engineer (CSE) 08.10.2021 CMPCT 861-862 (ET: N/A)]*
```c
int f(int *arr, int arrSize) {
    int r = 0;
    for (int i = 0; i < arrSize; ++i) {
        r = r ^ *(arr + i);
    }
    return r;
}
```

## 24. Find the Output of following C Program: *[BCC Assistant Programmer 12.02.2021 CMPCT 812 (ET: BUET)]*
```c
#include<stdio.h>
int function(int x[],int i){
    int s=x[i];
    if(i>0){
        s+=function(x,i-1);
    }
    printf("%d",s);
    return s;
}
int main(){
    int y[]={1,3,2,8};
    function(y,2);
    return 0;
}
```

## 25. (ii) নিচের C প্রোগ্রামটির ভুলগুলো সঠিক করুন এবং প্রোগ্রামটির আউটপুট লিখুন। *[BPSC Assistant Programmer (Ministry of Commerce) 2021 CMPCT 783 (ET: N/A)]*
```c
include<stdio.h>
int main{
    int i, sum=0
    for(i=1,i<=10,i++;{
        sum=sum+i
    }
    printf(Sum of number=d, sum)
    return 0
}
```

## 26. Write Output from below code: *[BITAC Assistant Maintenance Engineer (ICT) 2021 CMPCT 819 (ET: BUET)]*
```c
#include<stdio.h>
int main() {
    int i;
    char s[]="Bangladesh Industrial and Technical Assistant Center";
    char*s1;
    s1=s;
    for(i=0; i<10; i++) {
        printf("%c", s[i]);
        ++s1;
    }
    printf("\n");
    for(i=0; i<10; i++) {
        printf("%c", s1[i]);
        ++s1;
    }
    return 0;
}
```

## 27. Fill in the gape and find output of the following program: *[Titas Gas Assistant Engineer (CSE) 2021 CMPCT 823 (ET: BUET)]*
```c
#include<stdio.h>
int power(int n, int r){
    int sum, i;
    sum=1;
    for(i=1; i<=r; i++)
        sum*=n;
    return sum;
}
int main(){
    int n, r;
    scanf("%d %d", &n, &r);
    printf("%d", power(n, r));
    return 0;
}
```

## 28. Find Output: *[NESCO Junior Assistant Manager (ICT) 2021 CMPCT 911-912 (ET: BUET)]*
```c
#include <stdio.h>
int main() {
    int i, sum=0, x;
    for(i=0, x=0; i<=10; i+=2) {
        x=i+3;
        if(i==2)
            continue;
        if(i>=8)
            break;
        sum+=(i+x);
        printf("i=%d x=%d sum=%d\n", i, x, sum);
    }
    printf("Out site loop:\n i=%d x=%d sum=%d", i, x, sum);
    return(0);
}
```

## 29. Find the output of the following program. You must show each staps. *[NRCC Assistant Programmer 2021 CMPCT 931 (ET: N/A)]*
```c
#include<stdio.h>
int main(){
    int i=0, j=5, x=0, count=0;
    while(j>i){
        if(i==7)
            break;
        x=x+i+count;
        count=count+2;
        i++;
    }
    printf("i=%d, count=%d", i, count);
    printf("j=%d, x=%d", i, x);
    return 0;
}
```

## 30. Find out the output of the following program. *[SGFL Assistant General Engineer 2021 CMPCT 935 (ET: BUET)]*
```c
#include<stdlib.h>
#include<string.h>
int main(){
    int i=0, length;
    char string[] = "Hello\0 World!!";
    length = strlen(string);
    char*s = string;
    for(i=0; i<length; ++i)
        printf("%c", *++s);
    return 0;
}
```

## 31. After compilation and execution, what will be output in the following code: *[DPDC ( Technical part) Junior Assistant Manager (ICT) 2020 CMPCT 972 (ET: BUET)]*

## 32. Write down the output of following program: *[NACTAR Assistant Instructor (ICT) 2020 CMPCT 991 (ET: N/A)]*

## 33. What will be the output in C and java code? (i) C program: *[Combined 4 Banks Assistant Programmer 2020 CMPCT 1003 (ET: DU)]*

## 34. a) Using Pseudocode give an example of run time error. *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 CMPCT 1035-1036 (ET: BUET)]*

## 35. Find the Output: *[Sundharban Gas Assistant Programmer 2020 CMPCT 1047 (ET: N/A)]*

## 36. Find the error of given code *[Combined 5 Banks Assistant Maintenance Engineer 2019 CMPCT 1055 (ET: AUST)]*
```c
Unsigned inti
For(i=100; i<=0; --i)
    Printf("%d",i);
```

## 37. What is the output of following code? *[Bangladesh Competition Commission Programmer 2019 CMPCT 1062 (ET: DU)]*
```c
#include<stdio.h>
void main () {
    char *f [] = {"Ronaldo", "Messi", "Zidan", "Maradona"}, str[20];
    printf("%s\n", f[1]+2);
    printf("%s", f[2]+1);
}
```

## 38. Find the output of a program: *[DESCO Assistant Engineer (CSE) 2019 CMPCT 1117 (ET: BUET)]*
```c
#include<stdio.h>
int main() {
    char s[200], s1[200];
    gets(s);
    gets(s1);
    fun(s, s1);
    return 0;
}
int fun(char *s, char *sup) {
    if(s=="\0")
        return;
    else if(s==sup)
        fun(s+1, sup+1);
    else {
        printf("%s\n", s);
        fun(s+1, sup);
    }
}
```

## 39. Find the output of the code: *[DESCO Sub-Assistant Engineer (CSE) 2019 CMPCT 1120 (ET: BUET)]*
```c
#include <stdio.h>
#define x 9+2/4*3-2*4+(5-4)*3
void main() {
    int i,y;
    y=6+3*3/5;
    i=x*x+y;
    printf("%d",i);
}
```

## 40. What is the output of the following program? *[NPCBL Junior Technical Engineer 2019 CMPCT 1148 (ET: BUET)]*
```c
#define x 9+2/4*3-2*4+(5-4)*3
int main() {
    int i;
    int y;
    y=6+3*3/5;
    i=x*x+y;
    printf("%d",i);
    return 0;
}
```

## 41. Find the output of the following code: *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 CMPCT 1160 (ET: BUET)]*
```c
int a=3; int b=10;
if(a>b)
    printf("A");
else
    printf("B");
```

## 42. Find the output of the following code: *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 CMPCT 1160-1161 (ET: BUET)]*
```c
int i=0; int n=3;
while(i!=n) {
    if(i==3)
        continue;
    printf("%d", i);
    i++;
}
```

## 43. What is the output of following program? *[Sonali & Janata Bank Senior Officer (IT/ICT) 2018 CMPCT 1166 (ET: N/A)]*

## 44. Find the output of following program. *[Palli Sanchay Bank Assistant Programmer 2018 CMPCT 1169 (ET: N/A)]*
   i)
```c
int main() {
    int n = 10;
    for(;;)
        printf("%d", n);
    return 0;
}
```
   ii)
```c
int main() {
    int i = 2, j = 2;
    while (i?--i:j++)
        printf("%d", i);
    return 0;
}
```

## 45. Find the output following program: *[Palli Sanchay Bank Assistant Database Administrator 2018 CMPCT 1170 (ET: N/A)]*
```c
int main() {
    int a=5, b=2, c=1;
    if (a&&b>c)
        printf("Bangladesh");
    else
        break;
}
```

## 46. Find the output of following program. *[Palli Sanchay Bank Programmer 2018 CMPCT 1171 (ET: N/A)]*
   i)
```c
int main() {
    char str[120]= "Digital Bangladesh";
    int n;
    n = strlen(str);
    str[4] = '\0';
    printf("%s", str);
    return 0;
}
```
   ii)
```c
int main() {
    int i;
    for (i=0; i<5; i++) {
        if(i==3)
            continue;
        printf("%d\n", i);
    }
    return 0;
}
```

## 47. What will be the output of following program? *[Bangladesh Water Development Board Assistant Programmer 2018 CMPCT 1190 (ET: N/A)]*
```c
#include <stdio.h>
int main() {
    int i=-1, j=-1, k=0, l=2, m;
    m= i++ && j++ && k++ || l++;
    printf("%d %d %d %d %d", i, j, k, l, m);
    return 0;
}
```

## 48. Write output: *[Jiban Bima Corporation Assistant Programmer 2018 CMPCT 1212 (ET: N/A)]*
```c
#include<stdio.h>
#include<string.h>
int main() {
    char str1[20]="Bangladesh";
    char str2;
    str1[4]='\0';
    str2=strlen(str1);
    printf("%s",str1);
    return 0;
}
```

## 49. Write output: *[Jiban Bima Corporation Assistant Programmer 2018 CMPCT 1212 (ET: N/A)]*
```c
#include<stdio.h>
int main() {
    int i;
    for(i=0;i<5;++i) {
        if(i==3)
            continue;
        printf("%d ",i);
    }
    return 0;
}
```

## 50. Find output: *[NWPGCL Assistant Engineer (CSE) 2018 CMPCT 1213 (ET: N/A)]*
```cpp
#include<stdio.h>
int main() {
    int i=1,j=1,k=1;
    cout<<++i || ++j && ++k;
    cout<<i<<j<<k;
    return 0;
}
```

## 51. Find the mistake in the following program and write it correct form. *[Investment Corporation Bangladesh Assistant Programmer 2017 CMPCT 1216 (ET: N/A)]*
```c
unsigned int i;
for(i=100; i<=0; --i)
printf("%d",i);
return 0;
```

## 52. Find the output of a program. *[BTCL Assistant Manager (Technical) 2017 CMPCT 1255 (ET: N/A)], [BTCL Assistant Engineer (CSE) 10.01.2017]*
```c
#include<stdio.h>
#define N 7
void main() {
    char str[] = "abpqx";
    for(int i=0; i<N-2; i++)
        if(i%2) printf("%d ", str[i]++);
        else printf("%d ", str[i]--);
}
```

## 53. Write output: *[BCC Assistant Programmer 2017 CMPCT 1257 (ET: N/A)]*
```c
#include <stdio.h>
int main() {
    int i=-20, j=-1, k=2,m;
    m=++i && ++j && ++k;
    printf("%d, %d, %d, %d\n", i,j,k,m);
    return 0;
}
```

## 54. Write output: *[BCC Assistant Programmer 2017 CMPCT 1257-1258 (ET: N/A)]*
```c
#include <stdio.h>
int main() {
    int a=0, b=1, c=2;
    *((a)?&b:&a)=a?b:c;
    printf("%d, %d, %d\n",a,b,c);
    return 0;
}
```

## 55. Write output: *[BCC Assistant Programmer 2017 CMPCT 1258 (ET: N/A)]*
```c
#include <stdio.h>
int main() {
    float n=2;
    switch(n) {
        case 2:
            printf("Hi");
            break;
        default:
            printf("Hello");
    }
    return 0;
}
```

## 56. Write output: *[DESCO Assistant Engineer (CSE) 2016 CMPCT 1268 (ET: N/A)]*
```c
#include<stdio.h>
#define max(a,b) (a>b?a:b)
int main() {
    int i=1,j=2,k=0;
    k=max(i++,++j);
    printf("%d",k);
    return 0;
}
```

## 57. Write output: *[DESCO Assistant Engineer (CSE) 2016 CMPCT 1268 (ET: N/A)]*
```c
#include <stdio.h>
int sum(int i) {
    static int total=0;
    total+=i;
    return total;
}
int main() {
    int i;
    for(i=1; i<10; i++) {
        printf("%d ", sum(i));
    }
}
```

## 58. Find the output of the following program. *[Sonali Bank Ltd. Officer IT 2021 (ET: N/A)]*
```
int main() {
printf ("%d\t", sizeof (6.5));
printf ("%d\t", sizeof(90000));
printf ("%d\t", sizeof ("A"));
return 0; }
```

## 59. 2(a) Find the output of the following program *[BREB Assistant Programmer (AP) 21.02.2025 (ET: N/A)]*
```c
int main() {
    for (i=0; i<=5; i++) {
        continue;
    }
    printf("%d", i);
    return 0;
}
```

## 60. (a) Find the output of this program. *[DPDC Assistant Engineer (CSE) 17.10.2025 (ET: N/A)]*
```c
#include <stdio.h>
int main() {
 int n = 4;
 for (int i = 1; i <= n; i++) {
 for (int j = 1; j <= n - i; j++) {
 printf(" ");
 }
 for (int j = 1; j <= i; j++) {
 printf("*");
 }
 printf("\n");
 }
 return 0;
}
```

## 61. What is the output? *[BKKB Assistant Programmer 21.08.2026]*
```c
for(i=0;i<=6;i++) printf("%d", i+2)
```

## 62. Find the output of the following program. *[Sonali Bank Ltd. Officer IT 2021 (ET: N/A)]*

```
i=5;
While (i>=0)
printf("%d", i);
i=i-1;
}
```

## 63. 1 (b) Consider the following code snippet in a C like Programming language - *[46th BCS Computer Science (971) (ET: BPSC)]*

int a = 5, b= 18, c = 27,
a=b++ + ++c;
b = a++ - c --;
c= a++ + b --;

What will be the output of a, b, and c after execution of the above statements? Explain your answer. 6

## 64. 4. (a) Find the Output from the following Code: *[BCIC Assistant Programmer 2022 (ET: BUET)]*

```cpp
#include <iostream>
using namespace std;
int main() {
  int kp;
  bool a = true;
  bool b = false;
  int x, y;
  for( x = 3, y = 8; x <= 5, y <= 10; ++x, ++y)
  {
   kp = (x | y) + (a + b);
   cout << kp << endl;
   a = b;
   b = true - a;
  }
  return 0;
}
```

## 65. What will be the output in C and Java code? *[Combined 4 Banks Assistant Programmer 2020 (ET: DU)]*

(i) C program:

```
#include<stdio.h>
int main(){
    int a[] = {5,3,4,2,1};
    int i;
    for(i=0; i<10; i++)
        printf("%d\n", a[i]);
}
```

(ii) Java program:

```
public class MyFirst {
    public static void main(String[] args) {
        MyFirst obj = new MyFirst(n);
    }

    static int a = 10;
    static int n;
    int b = 5;
    int c;

    public MyFirst(int m) {
        System.out.println(a + ", " + b + ", " + c + ", " + n + ", " + m);
    }

    {
        b = 30;
        n = 20;
    }

    static {
        a = 60;
    }
}
```

# Recursion & Functions (44)

## 1. (a) Microprocessor এবং Microcontroller এর মধ্যে পার্থক্য লিখুন।
   (b) কোন প্রোগ্রামিং ভাষাকে 'C' programming language বলা হয়? একটি ছোট প্রোগ্রাম লিখুন, যা recursive function ব্যবহার করে ডিসপ্লেতে ৫ এর ফ্যাক্টোরিয়াল গণনা করবে। *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 CMPCT 1464 (ET: N/A)]*

## 2. What is recursion? *[BBA Assistant Programmer 12.07.2025 CMPCT 1432 (ET: BUET)]*

## 3. Write a C program to find the sum of digits of an integer number using "recursion". *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 CMPCT 1338 (ET: N/A)]*

## 4. Write recursive way below this program: *[Titas Gas Assistant Engineer (CSE) 24.05.2024 CMPCT 417 (ET: BUET)]*
```c
for(int i=1, i<n; i++)
    for(int j=0 ; j<i ; j ++)
        For( int k =0; k<i ; k++)
            X=X+1
```

## 5. Output find out from recursion: *[Combined Bank Assistant Programmer 09.02.2024 CMPCT 298 (ET: BIBM)]*
```c
#include <stdio.h>
void fun(int x){
    if(x<0) {
        return;
    }
    printf("%d\n",x--);
    fun(--x);
    printf("%d\n",x);
}
int main() {
    fun(5);
    return 0;
}
```

## 6. a) Using recursion, develop a computer program to find the n-th Fibonacci number using this rule. [5 marks] *[BPSC Assistant Maintenance Engineer 09.02.2024 BTBX 340 (ET: BPSC)]*

## 7. When a function is called more than one time that is called? *[BCC Assistant Programmer 11.11.2023 CMPCT 548 (ET: N/A)]*

## 8. Find the output of following program:
```c
int F(n) {
    if n == 0
    return 0;
    if n == 1
    return 1;
    return F(n-2)+F(n-1);
}
int main() {
    result F(5);
}
```
*[Sonali & Janata Bank Officer (IT) 14.10.2023 CMPCT 522 (ET: MIST)]*

## 9. (e) Write about the syntax of function. *[BARC Programmer 04.08.2023 CMPCT 598 (ET: N/A)]*

## 10. (a) Mention two basic differences between ‘Call by Value’ and ‘Call by Reference’. Write a simple program in C to swap two integer values using ‘Call by value’. *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 CMPCT 487 (ET: N/A)]*

## 11. (b) Write a program in C using recursion to find the factorial of an integer. *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 CMPCT 492 (ET: N/A)]*

## 12. What is function? *[Sheikh Hasina National Institute of Youth Development Instructor ICT 20.05.2023 CMPCT 507 (ET: N/A)]*

## 13. Write a C/C++ program to calculte factorial of N using recursive function. *[Milk Vita Assistant Manager (CSE/MIS) 2023 CMPCT 472 (ET: N/A)]*

## 14. Write the recursive function of the below problem and find the recurrence relation of the function. F(n) = 1+2+3+..........+(n-1)+n *[Milk Vita Assistant Manager (CSE/MIS) 2023 CMPCT 472 (ET: N/A)]*

## 15. (ক) C প্রোগ্রামিং ল্যাঙ্গুয়েজে user defined function এবং library function এর পার্থক্য লিখুন। *[17th NTRCA Lecturer (ICT) (CSE): 2023 CMPCT 600 (ET: N/A)]*

## 16. (ক) Call by Value এবং Call by Reference এর মধ্যে পার্থক্য কী? *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 617 (ET: N/A)]*

## 17. (ঘ) উদাহরণসহ Parameter Passing ব্যাখ্যা করুন। *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 617 (ET: N/A)]*

## 18. (খ) উদাহরণসহ recursion ব্যাখ্যা করুন। *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 619 (ET: N/A)]*

## 19. (ক) Tower of Hanoi সমস্যাটি সমাধানের জন্যে একটি recursive অ্যালগরিদম লিখুন। *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 622 (ET: N/A)]*

## 20. (a) Write down a recursive function to find out number of digits is an integer number (n). Draw the recursion tree when n= 5396. *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 CMPCT 690 (ET: N/A)]*

## 21. What are the differences between call by value and call by Reference? *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 CMPCT 667 (ET: N/A)], [BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 CMPCT 677 (ET: N/A)]*

## 22. What do you mean by recursion? Calculate factorial function using recursion with C programming code. *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 CMPCT 679 (ET: N/A)]*

## 23. Distinguish between Call by value and Call by referee in C/C++. *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 670 (ET: N/A)]*

## 24. Write a recursive algorithm to find the factorial of a positive integer from 1 to N. *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 674 (ET: N/A)]*

## 25. Write a program with a recursive function that shows the sum of its digits. For example, input =3426, output will be 3+4+2+6=15. *[GTCL Assistant Engineer (CSE) 2022 CMPCT 684 (ET: BUET)]*

## 26. Paython এ Recursive function ব্যবহার করে একটি ধনাত্মক সংখ্যার factorial মান বের করার function লিখ? *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 CMPCT 866 (ET: BUET)]*

## 27. (খ) Recursion কি? Recursion পদ্ধতিতে একটি Integer সংখ্যার Factorial নির্ণয়ের জন্য C-Language এ একটি Program লিখুন। *[BPSC Assistant Programmer (ICT Ministry) 2021 CMPCT 767 (ET: N/A)]*

## 28. Given an integer number the following C program finds the sum of the digits of the number using recursion. You need to complete the recursive function in the following program. So that it does the intended task. *[BTCL Assistant Manager (Technical) 2021 CMPCT 764 (ET: BUET)]*
```c
#include<stdio.h>
int someDigits(int num) {
    if(num==0)
        return 0;
    else
        return num%10+sumDigits(num/10);
}
int main() {
    int n;
    scanf("%d",&n);
    printf("%d", sumDigits(n));
    return 0;
}
```

## 29. (b) Write down a pseudocode/program to generate all possible permutation for a given word. *[BPSC Workshop Maintenance Engineer (CSE) 2021 CMPCT 793 (ET: N/A)]*

## 30. Write a program in C/Java to find out the factorial of a number using recursion also write its iterative program. *[BPSC Assistant Programmer (Ministry of Health) 2021 CMPCT 915 (ET: N/A)]*

## 31. ১. পাইথন প্রোগ্রামিং এর রিকার্সিভ ফাংশন ব্যবহার করে ১০টি সংখ্যার যোগফল বের করার প্রোগ্রাম লিখ। *[PGCL Sub Assistant Engineer (CSE) 2021 CMPCT 946 (ET: BUET)]*

## 32. (ii) Recursion কী? Recursion পদ্ধতির একটি Simple C-programming এর Code লিখুন। *[BPSC Assistant Network Engineer 2020 CMPCT 954 (ET: N/A)]*

## 33. Usually, recursion involves a function calling itself until specified condition is met and it is very useful to find out the factorial. Write a recursive algorithm to find the factorial of a number. *[Sonali & Janata Bank Officer (IT) 2020 CMPCT 985 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*

## 34. (a) Write down a function to compute the sum of the row an $n \times m$ matrix of integer. *[BPSC Assistant Programmer (CSE) 2019 CMPCT 1130-1131 (ET: N/A)]*

## 35. What is recursive function? Give an example of recursive function. *[WZPDCL Assistant Engineer (CSE) 2019 CMPCT 1152 (ET: KUET)]*

## 36. Difference between call by value and call by reference with example. *[Palli Sanchay Bank Assistant Programmer 2018 CMPCT 1166-1167 (ET: N/A)]*

## 37. Write Algorithm of Fibonacci series. *[Palli Sanchay Bank Programmer 2018 CMPCT 1171-1172 (ET: N/A)]*

## 38. Write the performance of a non-recursive function which is written in recursive way. *[Agrani Bank Ltd. Officer (ICT) 2017 CMPCT 1224 (ET: N/A)]*

## 39. Write a program in C with recursive function to compute the value $X^n$ where n is a positive integer and x has real value. *[Multiple Ministry Assistant Programmer 2017 CMPCT 1235-1236 (ET: N/A)]*

## 40. 1 (a) Mention two basic differences between 'call by value' and 'call by Reference'. Write a program in c/c++ Programming language to swap two integer values using 'call by Reference'. ৫ *[46th BCS Computer Science (971) (ET: BPSC)]*

## 41. Write a recursive function that returns a boolean after taking a string as parameter to check if its a palindrome or not. *[Combined Bank Senior Officer (IT) 31.01.2022]*

## 42. 1(c) Write a recursive C function to find out GCD of two integers. Using that function, explain steps of finding GCD of (96, 36) *[47th BCS Computer Science (971) (ET: BPSC)]*

## 43. 5(b) Write down a recursive function to find out number of digits in an integer number(n) *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 (ET: BPSC)]*

## 44. 1(b) How do recursion and iteration exhibit different impacts in terms of stack usage and memory overhead? Explain with examples. *[47th BCS Computer Science (971) (ET: BPSC)]*

# Operators, Data Types & Language Concepts (28)

## 1. Describe run time error vs compile time error. *[RAKUB Assistant Network Engineer 05-06-2026]*

## 2. What is the difference between Null and Void? *[BCC Assistant Programmer 11.11.2023 CMPCT 546 (ET: N/A)]*

## 3. What can be used to terminate for(;;)? *[BCC Assistant Programmer 11.11.2023 CMPCT 547 (ET: N/A)]*

## 4. What will occur when an array is declared without size? *[BCC Assistant Programmer 11.11.2023 CMPCT 548 (ET: N/A)]*

## 5. (b) What is the difference between sizeof c+1 and sizeof (c+1)? *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 CMPCT 483 (ET: N/A)]*

## 6. (ক) Local variable এবং Global variable এর মধ্যে পার্থক্য লিখুন। *[17th NTRCA Lecturer (ICT) (CSE): 2023 CMPCT 601 (ET: N/A)]*

## 7. (খ) আমি কী ৩২৬৭৮ মান সংরক্ষণ করতে ‘int’ ডাটা টাইপ ব্যবহার করতে পারি? না পারলে কেন? *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 617 (ET: N/A)]*

## 8. (গ) ‘++i’ এবং ‘i++’ অভিব্যক্তি দুটির মধ্যে পার্থক্য কী? উদাহরণসহ ব্যাখ্যা করুন। *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 617 (ET: N/A)]*

## 9. Write down the types of errors which can occur the execution of a program. *[BARI Assistant Maintenance Engineer 26.08.2022 CMPCT 702 (ET: N/A)]*

## 10. What is the main difference between structure and array in C programming? Explain with examples. *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 CMPCT 635 (ET: N/A)]*

## 11. Difference between array and structure data type. *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 CMPCT 679 (ET: N/A)], [Ministry of Food Database Manager 29.11.2022 (ET: BPSC)]*

## 12. Write the syntax of while and do while loop. *[CAAB Assistant Programmer (AP) 2022 CMPCT 726 (ET: N/A)]*

## 13. What is nested structure in C programming? Explain with example. *[SPCB Sub-Assistant Programmer 2022 CMPCT 741 (ET: N/A)]*

## 14. (ii) C Programming Language এ Array and Structure এর মধ্যে পার্থক্য লিখুন। *[BPSC Assistant Programmer (Ministry of Commerce) 2021 CMPCT 784 (ET: N/A)]*

## 15. Write some default data type in C. *[BCC CA Monitoring System Project 2021 CMPCT 830 (ET: N/A)]*

## 16. Write the difference between Structure and Array. *[BOF Assistant Engineer (EEE/ME/CSE) 2021 CMPCT 922 (ET: N/A)]*

## 17. Short question: (i) Difference between ++i and i++ (ii) Difference between Overloading and Overriding (iii) Polymorphism in Java (iv) String variable (v) Control structure in C programming (vi) Stack (vii) Debugging (viii) Increment and Decrement process in C programming (ix) Object in C++ (x) Data encapsulation *[National University Assistant Programmer 2020 CMPCT 978-980 (ET: DU)]*

## 18. নিচের if-else কে switch case এ পরিনত করুন। if(ch== 'A':: ch== 'E' :: ch== 'I' :: ch == 'O':: ch== 'U') *[BPSC Assistant Maintenance Engineer (CSE) 2020 CMPCT 1021 (ET: N/A)]*

## 19. Answer the following question: *[Bangladesh Competition Commission Programmer 2019 CMPCT 1063 (ET: DU)]*
   a. Polymorphism refers to \_\_\_\_\_\_\_?
   b. What is the simplest method to prove that a graph is bipartite?
   c. In C what is the correct syntax to a send a 3- dimension array as a parameter?
   d. The Size of the character variable in C is \_\_\_\_\_?
   e. In Java what is true about private constructor?

## 20. Coding এর সময় সংঘটিত ভুলসমূহ উদাহরণসহ ব্যাখ্যা করুন। *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1080 (ET: N/A)]*

## 21. উদাহরণসহ i++ and ++i এর মধ্যে পার্থক্য লিখুন। Nested if কী? *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1082 (ET: N/A)]*

## 22. (খ) C প্রোগ্রামিং ল্যাঙ্গুয়েজে Structure ও Union এর মধ্যে পার্থক্য কী? উদাহরণসহ লিখুন। *[16th NTRCA Lecturer (ICT) (ICT): 2019 CMPCT 1083 (ET: N/A)]*

## 23. Which of the following is the correct order of evaluation? *[BREB Assistant Hardware & Network Engineer 2019 CMPCT 1124 (ET: BREB)]*

## 24. (c) Is it possible to convert all if-else code into switch code block? Give an example. *[BPSC Assistant Programmer (CSE) 2019 CMPCT 1130-1131 (ET: N/A)]*

## 25. Using examples explain data types used in C language. *[Multiple Ministry Assistant Programmer 2017 CMPCT 1231 (ET: N/A)]*

## 26. Explain in details the different forms of looping statement in C language. *[Multiple Ministry Assistant Programmer 2017 CMPCT 1233-1235 (ET: N/A)], [NTMC Assistant Maintenance Engineer (AME) 06.06.2022 (ET: BPSC)]*

## 27. 1(d) Explain differences between structure and union with examples. *[47th BCS Computer Science (971) (ET: BPSC)]*

## 28. What do you mean by operator precedence in C programming? Rewrite the following operators in ascending order of precedence. 5 *[Ministry of Food Database Manager 29.11.2022 (ET: BPSC)]*

+ , (), ==, % , &&

# Flowcharts & Algorithms (23)

## 1. Draw and clearly describe a step-by-step flowchart for a User Login system. Your login must include: Taking a Username and Password as input. Checking the database. If correct: Granting access. If wrong: Adding 1 to a failed attempt counter. Access denied and block the account if the counter reaches 3. *[Senior Officer (IT) (Job ID: 10225) 22.05.2026 (ET: N/A)]*

## 2. Draw a Flow chart for print odd number for 1 to N. *[BCC Assistant Programmer 18.10.2025 CMPCT 1442 (ET: BCC)]*

## 3. দুইটি সংখ্যার গ.সা.গু নির্ণয়ের জন্য ফ্লোচার্ট অঙ্কন করুন ও অ্যালগরিদম লিখুন। *[18th NTRCA Assistant Teacher (ICT) 12.07.2024 CMPCT 406 (ET: N/A)]*

## 4. ১ থেকে ১০০ পর্যন্ত নাম্বার প্রদর্শনের ফ্লোচার্ট আক। *[BTCL - Junior Assistant Manager ( Technical) 05.04.2024 CMPCT 381 (ET: BUET)]*

## 5. Write Algorithm and flowchart to find odd numbers between 1 to n where n is a positive integer. *[Ministry of Land Assistant Maintenance Engineer 2023 CMPCT 596 (ET: N/A)]*

## 6. Write an Algorithm to check a number is Prime or not Prime. *[NSDA Assistant Programmer 04.03.2022 CMPCT 656 (ET: N/A)]*

## 7. Write Algorithm and flowchart for printing 1+3+5+ \dots + N. *[NPCBL Junior Assistant Manager (ICT) 2022 CMPCT 643 (ET: BUET)]*

## 8. Write down the algorithm and draw the flowchart of Quadratic equation. *[CAAB Programmer 2022 CMPCT 722 (ET: N/A)]*

## 9. Draw a flowchart and write algorithm for finding Factorial value of an integer number. *[CAAB Assistant Maintenance Engineer (AME) 2022 CMPCT 723 (ET: N/A)]*

## 10. Draw a flowchart of the following series: 1+3+5+7+\dots+N *[CAAB Assistant Programmer (AP) 2022 CMPCT 725 (ET: N/A)]*

## 11. (খ) Algorithm কি? Algorithm প্রকাশের তিনটি পদ্ধতির নাম লিখুন। *[BPSC Assistant Programmer (ICT Ministry) 2021 CMPCT 770 (ET: N/A)]*

## 12. Three types of control statements and their graphical presentation using flowchart or flow graph. *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 CMPCT 1037-1038 (ET: BUET)]*

## 13. (ক) Loop কী? প্রবাহচিত্রসহ এর গঠন ব্যাখ্যা করুন। *[16th NTRCA Lecturer (ICT) (ICT): 2019 CMPCT 1084 (ET: N/A)]*

## 14. Write a pesudcode that takes in one positive number only and returns the factor for that number. *[Combined Bank Senior Officer (IT/ICT) 2019 CMPCT 1113 (ET: DU)]*

## 15. Write down the psudo-code that accepts i, n is integer and value as input, store all n integers in an array, called pairs and return all pairs where the summation of individual's pair=value. *[Sonali & Janata Bank Senior Officer (IT/ICT) 2018 CMPCT 1165 (ET: N/A)]*

| Length: | Input | Output |
|---|---|---|
| Array | 5 | {1,5}, {7,-1} |
| Summation value: | 1 7 -1 5 -7 |  |
|  | 6 |  |

## 16. Draw flowchart to input five positive numbers and sort them is ascending order. *[Combined 3 Banks Assistant Programmer 2018 CMPCT 1199 (ET: N/A)]*

## 17. ATM pin code flow chart (user input define). decision take (successful, failure) *[Sonali Bank Assistant Database Administrator 09.01.2026]*

## 18. 7 (b) Given three integers A, B and C. Draw a flowchart to determine the largest among them. 5 marks *[Ministry of Food Network/Website Manager 30.11.2022 (ET: BPSC)]*

## 19. ৬) (ক) 1+3+5+......+100 সিরিজটির যোগফল বের করার এলগরিদম ও ফ্লোচার্ট লিখুন। *[Nuclear Powerplant Company Bangladesh Limited (NPCBL) Junior Executive Trainee 2022 (ET: IBA)]*

## 20. (৩) (ক) এলগরিদম ও ফ্লোচার্ট কী? তিনটি সংখ্যার মধ্যে বড় সংখ্যাটি নির্ণয়ের এলগরিদম লিখুন। *[15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

## 21. Draw or describe a Flowchart to determine the largest of three distinct numbers (A, B, C). *[Combined Bank Assistant Programmer 17.01.2026]*

## 22. ৪(গ) প্রোগ্রাম তৈরির ধাপসমূহ আলোচনা করুন। ৬ *[15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

## 23. ৪). একটি সংখ্যা Prime Number কিনা, তার ফ্লোচার্ট অংকন কর। *[Gas Transmission Company Limited Sub Assistant Engineer (CSE) 26.11.2021 (ET: BUET)]*

# String Manipulation & Algorithms (17)

## 1. Write a function that takes a string as input and changes each alphabetic character to the next character. Non-alphabetic characters should remain unchanged while maintaining case sensitivity. Also mention the time complexity of your solution. *[ICB Securities Trading Company Limited Assistant Programmer 27.06.2026 debug it (ET: N/A)]*

## 2. Write a C or Java program to convert string to integer without using any built-in function. *[DPDC Assistant Manager (ICT) 27.06.2025 CMPCT 1362 (ET: BUET)]*

## 3. Write a C program to check whether a string is a Palindrome. *[BUET Assistant Programmer 21.06.2025 CMPCT 1433 (ET: BUET)]*

## 4. String reverse program but without without using the library function. *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 CMPCT 660 (ET: N/A)], [BREB Assistant Programmer 18.02.2023 CMPCT 468 (ET: N/A)]*

## 5. Write a C program upper case to lower case conversion. *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 CMPCT 475 (ET: N/A)]*

## 6. Find occurrence of a Character in a string. String: Bangladesh is a big country. Sample Input: b, Output: 2 times Sample Input p, Output: Not foud this letter *[BKSP Assistant Programmer 03.12.2022 CMPCT 729 (ET: N/A)]*

## 7. Write a C program to remove given character from string: Example input: programming and we want to remove: gram now output: proming without having the gram from string. *[RPGCL Assistant Manager (ICT) 2022 CMPCT 652 (ET: BUET)]*

## 8. Write a program IPv4 IP validation from given IP with valid and not valid. *[RPGCL Assistant Manager (ICT) 2022 CMPCT 653 (ET: BUET)]*

## 9. (c) Write down a program to find length of a string without using any library function. *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 CMPCT 892 (ET: N/A)]*

## 10. What is the purpose of '\0' character in C? *[BCC CA Monitoring System Project 2021 CMPCT 830 (ET: N/A)]*

## 11. Write a program to read a character “lower case ” and convert it into upper case. *[BAUST Assistant Programmer 2021 CMPCT 918-919 (ET: N/A)]*

## 12. Given a IPv4 address string, write C/C++/JAVA code to show the class the IP address belongs to. *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 CMPCT 923-924 (ET: CTI)]*
   Sample Input: 192.168.0.0
   Sample Output: Class C

## 13. (b) Write down a C function to sort a list of strings in alphabetic order. *[BPSC Assistant Programmer (CSE) 2019 CMPCT 1130-1131 (ET: N/A)]*

## 14. (a) Write an algorithm to find Palindrome number. *[BPSC Assistant Programmer (ICT) 2019 CMPCT 1140 (ET: N/A)]*

## 15. Check string str2 is superscript of string str1. *[NESCO Manager (Software) 2018 CMPCT 1209-1210 (ET: N/A)]*

| Input | Output |
|---|---|
| str1=x str2=x^x | Yes |
| str1=x str2=x^2 | No |

## 16. String - Find frequency of each character. *[Huo Academy Coding Practice Set habib collection 60 (ET: N/A)]*

## 17. 3. (b) Write down a program in C/C++ to reverse a string. (4 marks) *[NTMC Assistant Maintenance Engineer (AME) 06.06.2022 (ET: BPSC)]*

# Pointers (7)

## 1. অথবা, (ক) Pointer কী? Pointer ব্যবহারের সুবিধাগুলো লিখুন। *[17th NTRCA Lecturer (ICT) (CSE): 2023 CMPCT 600 (ET: N/A)]*

## 2. (গ) পয়েন্টার কী? Malloc( ) এবং Calloc( ) এর মধ্যে পার্থক্য লিখুন। *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 619 (ET: N/A)]*

## 3. Describe Dynamic memory allocation in programming in C? *[SPCB Sub-Assistant Programmer 2022 CMPCT 738 (ET: N/A)]*

## 4. (a) What is the difference between array and pointer? *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 CMPCT 891-892 (ET: N/A)]*

## 5. Find the output. *[Combined Bank Assistant Programmer 22.05.2026]*
```c
#include
int main() {
int ledger[5] = {10, 20, 30, 40, 50};
int *ptr1 = (int *)(&ledger + 1);
int *ptr2 = (int *)(ledger + 1);
printf("%d, %d", *(ptr1 - 1), *(ptr2 + 2));
return 0;
}
```

## 6. 1(a) In the case of C programming, how does pointer arithmetic behave? Illustrate with an example. *[47th BCS Computer Science (971) (ET: BPSC)]*

## 7. 4. (a) Why are pointers dangerous in some programming instances? (4 marks) *[NTMC Assistant Maintenance Engineer (AME) 06.06.2022 (ET: BPSC)]*

# Formula-Based Series (Practice) (5)

## 1. Sum of Cubes — find the sum of the series $1^3 + 2^3 + 3^3 + \dots\dots\dots\dots + n^3$ using its closed-form formula. *[Huo Academy Coding Practice Set habib collection 25 (ET: N/A)]*

## 2. Geometric Progression (GP) — find the sum of a geometric series using its closed-form formula. *[Huo Academy Coding Practice Set habib collection 28 (ET: N/A)]*

## 3. Arithmetic Progression (AP) — find the sum of an arithmetic series using its closed-form formula. *[Huo Academy Coding Practice Set habib collection 29 (ET: N/A)]*

## 4. Factorial Sum — find the sum of the series $1! + 2! + 3! + \dots\dots\dots\dots + n!$ *[Huo Academy Coding Practice Set habib collection 30 (ET: N/A)]*

## 5. Fibonacci Series Sum — find the sum of the first n terms of the Fibonacci series. *[Huo Academy Coding Practice Set habib collection 31 (ET: N/A)]*

# File Handling (5)

## 1. Name Top C 5 File Management Function Name. *[BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*

## 2. Write a function in Python programming language which takes a filename as parameter, orders first 10 line in output. *[BCC Assistant Programmer 12.02.2021 CMPCT 814 (ET: BUET)]*

## 3. You have a file name accounts.txt which contain the following information. Now write a C/C++/Java program to find the following: Total balance of saving account, Find the highest and second highest balance of saving account. *[NRCC Assistant Programmer 2021 CMPCT 931-932 (ET: N/A)]*

## 4. Folder থেকে একটি Image নিয়ে ঐ Image এর নামের .jpeg extention কে .png extention এ convert করার জন্য Python language এর Function লিখুন? *[PGCB Sub-Assistant Engineer (CSE) 2020 CMPCT 1046 (ET: BUET)]*

## 5. Question: 1 *[ICB Securities Trading Company Limited Assistant Programmer (Ap. Test) 11.07.2026 (ET: DU CSE)]*

A file student.txt contains records in the format: StudentID Name Marks1 Marks2 Marks3 Marks4
Write a program that:
(a)(3 Marks) Calculates total and average marks.
(b) (3 Marks) Assigns grades (A+, A, B,C,F). Where,

| Marks | ≥80 | ≥70 | ≥60 | ≥50 | <50 |
|---|---|---|---|---|---|
| Grade | A+ | A | B | C | F |

(c) (3 Marks) Displays the top scored three students.
(d) (3 Marks) Displays the subject having the highest average mark.

# Command Line Arguments & Basic Programs (1)

## 1. Write a C program that takes inputs integer values from command line interface and print the summation of the integers. *[DPDC Assistant Manager (ICT) 27.06.2025 CMPCT 1361 (ET: BUET)]*
