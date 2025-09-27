// class Node {
//     constructor(data) {
//         this.data=data
//         this.next=null;
//     }
// }

// class SinglyLinkList {
//     constructor() {
//         this.head=null;
//     }

//     insert(data){
//         let newNode=new Node(data);

//         if (!this.head) {
//             this.head=newNode;
//         }
//         else{
//             let current=this.head;
//             while (current.next) {
//                  current=current.next
//             }
//             current.next=newNode;
//         }
//     }

//     deleteValue(val) {
//         if (!this.head) return; // empty list

//         // Delete head
//         if (this.head.data === val) {
//             this.head = this.head.next;
//             return;
//         }

//         let current = this.head;
//         while (current.next && current.next.data !== val) {
//             current = current.next;
//         }

//         // Skip the node if found
//         if (current.next) {
//             current.next = current.next.next;
//         }
//     }


//     deleteData(value){
//         // isemty
//         if (!this.head) {
//             return;
//         }
//         // isemty

//         // head data delete 
//         if (this.head.data===value) {
//             this.head = this.head.next;
//             return;
//         }
//         let current=this.head;
//         while (current.next && current.next.data !== value) {
//             current=current.next;
//         }


//        if (current.next) {
//           current.next=current.next.next;
//        }

//         // head data delete 
//     }


  


//     display(){
//         let current=this.head;
//         while (current) {
//             console.log(current.data);
//             current=current.next;
//         }
//     }
// }


// let mydata=new SinglyLinkList();
// mydata.insert(10);
// mydata.insert(13);
// mydata.insert(14);
// mydata.deleteData(14);
// mydata.deleteData(10);
// let myddd=[];
// mydata.display();



class Node {
    constructor(data) {
        this.data=data;
        this.next=null;
    }
}

class LinkList {
    constructor (){
        this.head=null;
    }

    insert(data){
        let newNode=new Node(data);

        if (!this.head){
           this.head=newNode;
           return
        }
       
        let current=this.head;
      while (current.next) {
          current=current.next;
      }
      current.next=newNode;
       

    }

    update(old,newdata){
      if (!this.head) {
         console.log('your data is emty')
      }

      let current=this.head;
      let found=false;
  while (current) {
    if (current.data===old) {
        current.data=newdata;
        found=true;
        break;
    }
    current=current.next
  }
  if (!found) {
    console.log('data not found')
  }
    }

    deleteData(val){
        if (!this.head) {
            console.log("your data is emty");
            return;
        }

        if (this.head.data===val) {
            this.head=this.head.next;
            return;
        }

        let current=this.head;
        while (current.next && current.next.data !==val) {
            current=current.next;
        }
        if (current.next) {
            current=current.next.next;
        }
    }

    printData () {
       let current=this.head;

       while (current) {
         console.log(current.data);
         current=current.next;
       }
    }

}

let Data=new LinkList();

Data.insert(10)
Data.insert(20)
Data.insert(40)
Data.insert(50);
Data.update(50,500)
Data.printData()
