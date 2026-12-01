#include <stdio.h>
int main()
{
 int age;
 char ch;
 char name[30];
 printf("Enter age: ");
 scanf("%3d", &age);
 getchar();
 printf("Enter a character: ");
 ch = getchar();
 getchar();
 printf("Enter name: ");
 fgets(name, sizeof(name), stdin);
 printf("Age = %d, Character = ", age);
 putchar(ch);
 printf("Name = ");
 puts(name);
 return 0;
}