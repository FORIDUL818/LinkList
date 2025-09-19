class Node {
    constructor(data){
        this.data=data;
        this.next=null;
    }
}

// Create the first node (head of the list)
// let head = new Node(10);
// head.next=300;
// console.log(head.next);
// // Link the second node
// head.next = new Node(20);

// // Link the third node
// head.next.next = new Node(30);

// // Link the fourth node
// head.next.next.next = new Node(40);

// console.log(head.next.next.next.data)
// console.log(head.next.next.next.next)


class SircularList{
    constructor(){
        this.head=null;
    }

    insertData(data){
     
        let newNode=new Node(data);

        if (!this.head) {
            this.head=newNode;
        }
        else{
            let current=this.head;
             while (current.next) {
                current=current.next;
             }
             current.next=newNode;
        }

    }

    deleteNode(key){

        if (!this.head) {
            return;
        }

        let current=this.head;
        let prev=null;

        if (current.data===key) {
            
            if (current.next ===this.head) {
                this.head=null;
                return;
            }

            let temp=this.head;
            while (temp.next !==this.head) {
                temp=temp.next;
            }
            temp.next=current.next;
            this.head=current.next;
            return;
        }

        do{
            prev=current;
            current=current.next;
           
            if (current.data===key) {
                prev.next=current.next;
                return;
            }

        }while(current !==this.head);
        

    }


    print(){
        let current=this.head;
        while (current) {
            console.log(current.data)
            current=current.next;
        }
    }
}

let data=new SircularList();
data.insertData(10);
data.insertData(20);
data.deleteNode(20);
data.print();
