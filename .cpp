#include<iostream>
class node{
int data;
node* next;
};
class linkedList{
 private:
       node* head;
       public:
         linkedList() : head(nullptr) {}
            void insert(int value) {
                node* newNode = new node;
                newNode->data = value;
                newNode->next = head;
                head = newNode;
    
            }