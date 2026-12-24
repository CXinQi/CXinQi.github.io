/* Real answers, recorded from the app running on a laptop with qwen2.5-coder:1.5b. */
const SAVED = {
 "documents": [
  {
   "id": 1,
   "kind": "pdf",
   "name": "database-notes.pdf",
   "pages": 4
  }
 ],
 "answers": {
  "What is a primary key?": [
   {
    "sources": [
     {
      "document_id": 1,
      "page": 1,
      "text": "Database Systems: sample notes Week 1: Keys and relationships A relational database stores data in tables. Each row is one record and each column is one attribute. A primary key is a column, or a set of columns, that identifies each row uniquely. It cannot be null and it should not change over time. A student number is a better primary key than a name, because two students can share a name. A foreign key is a column that refers to the primary key of another table. It keeps the data consistent: the database will refuse an enrolment for a student who does not exist. This rule is called referential integrity. A many-to-many relationship needs a third table, often called a junction table.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     },
     {
      "document_id": 1,
      "page": 2,
      "text": "Week 2: Normalisation Normalisation organises tables so that each fact is stored once. Storing a fact twice wastes space and, worse, lets the two copies disagree. These problems are called update, insertion, and deletion anomalies. First normal form (1NF): every cell holds a single value, and there are no repeating groups. A cell containing three phone numbers breaks 1NF. Second normal form (2NF): the table is in 1NF and every non-key column depends on the whole primary key, not just part of it. This only matters when the key has more than one column. Third normal form (3NF): the table is in 2NF and no non-key column depends on another non-key column. If a table stores both postcode and city, the city depends on the postcode, so it belongs in its own table.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     },
     {
      "document_id": 1,
      "page": 2,
      "text": "column depends on another non-key column. If a table stores both postcode and city, the city depends on the postcode, so it belongs in its own table. Denormalisation means duplicating some data on purpose to make reads faster. It is a trade-off, because every copy has to be kept up to date.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     },
     {
      "document_id": 1,
      "page": 4,
      "text": "Week 4: Indexes An index is a separate, sorted structure that lets the database find rows without reading the whole table. Most databases use a B-tree, which needs only a few steps even for millions of rows. Indexes speed up searching, sorting, and joining, but they have a cost. Each insert, update, or delete must also update every index on the table, and each index takes disk space. Good candidates are columns that appear often in WHERE and JOIN conditions and that have many different values. A column with only two possible values, such as yes or no, usually gains little. A composite index covers several columns. Order matters: an index on (surname, first name) helps a search by surname, but not a search by first name alone.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     }
    ]
   },
   {
    "text": "A"
   },
   {
    "text": " primary"
   },
   {
    "text": " key"
   },
   {
    "text": " is"
   },
   {
    "text": " a"
   },
   {
    "text": " column"
   },
   {
    "text": ","
   },
   {
    "text": " or"
   },
   {
    "text": " a"
   },
   {
    "text": " set"
   },
   {
    "text": " of"
   },
   {
    "text": " columns"
   },
   {
    "text": ","
   },
   {
    "text": " that"
   },
   {
    "text": " identifies"
   },
   {
    "text": " each"
   },
   {
    "text": " row"
   },
   {
    "text": " uniquely"
   },
   {
    "text": " and"
   },
   {
    "text": " cannot"
   },
   {
    "text": " be"
   },
   {
    "text": " null"
   },
   {
    "text": "."
   },
   {
    "checked": [
     {
      "text": "A primary key is a column, or a set of columns, that identifies each row uniquely and cannot be null.",
      "source": 1,
      "ok": true
     }
    ]
   }
  ],
  "Why does a foreign key keep data consistent?": [
   {
    "sources": [
     {
      "document_id": 1,
      "page": 1,
      "text": "Database Systems: sample notes Week 1: Keys and relationships A relational database stores data in tables. Each row is one record and each column is one attribute. A primary key is a column, or a set of columns, that identifies each row uniquely. It cannot be null and it should not change over time. A student number is a better primary key than a name, because two students can share a name. A foreign key is a column that refers to the primary key of another table. It keeps the data consistent: the database will refuse an enrolment for a student who does not exist. This rule is called referential integrity. A many-to-many relationship needs a third table, often called a junction table.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     },
     {
      "document_id": 1,
      "page": 2,
      "text": "column depends on another non-key column. If a table stores both postcode and city, the city depends on the postcode, so it belongs in its own table. Denormalisation means duplicating some data on purpose to make reads faster. It is a trade-off, because every copy has to be kept up to date.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     },
     {
      "document_id": 1,
      "page": 2,
      "text": "Week 2: Normalisation Normalisation organises tables so that each fact is stored once. Storing a fact twice wastes space and, worse, lets the two copies disagree. These problems are called update, insertion, and deletion anomalies. First normal form (1NF): every cell holds a single value, and there are no repeating groups. A cell containing three phone numbers breaks 1NF. Second normal form (2NF): the table is in 1NF and every non-key column depends on the whole primary key, not just part of it. This only matters when the key has more than one column. Third normal form (3NF): the table is in 2NF and no non-key column depends on another non-key column. If a table stores both postcode and city, the city depends on the postcode, so it belongs in its own table.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     },
     {
      "document_id": 1,
      "page": 4,
      "text": "Week 4: Indexes An index is a separate, sorted structure that lets the database find rows without reading the whole table. Most databases use a B-tree, which needs only a few steps even for millions of rows. Indexes speed up searching, sorting, and joining, but they have a cost. Each insert, update, or delete must also update every index on the table, and each index takes disk space. Good candidates are columns that appear often in WHERE and JOIN conditions and that have many different values. A column with only two possible values, such as yes or no, usually gains little. A composite index covers several columns. Order matters: an index on (surname, first name) helps a search by surname, but not a search by first name alone.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     }
    ]
   },
   {
    "text": "A"
   },
   {
    "text": " foreign"
   },
   {
    "text": " key"
   },
   {
    "text": " in"
   },
   {
    "text": " a"
   },
   {
    "text": " relational"
   },
   {
    "text": " database"
   },
   {
    "text": " keeps"
   },
   {
    "text": " data"
   },
   {
    "text": " consistent"
   },
   {
    "text": " by"
   },
   {
    "text": " enforcing"
   },
   {
    "text": " refer"
   },
   {
    "text": "ential"
   },
   {
    "text": " integrity"
   },
   {
    "text": "."
   },
   {
    "text": " This"
   },
   {
    "text": " rule"
   },
   {
    "text": " ensures"
   },
   {
    "text": " that"
   },
   {
    "text": " the"
   },
   {
    "text": " data"
   },
   {
    "text": " in"
   },
   {
    "text": " the"
   },
   {
    "text": " foreign"
   },
   {
    "text": " key"
   },
   {
    "text": " column"
   },
   {
    "text": " matches"
   },
   {
    "text": " the"
   },
   {
    "text": " primary"
   },
   {
    "text": " key"
   },
   {
    "text": " values"
   },
   {
    "text": " in"
   },
   {
    "text": " the"
   },
   {
    "text": " referenced"
   },
   {
    "text": " table"
   },
   {
    "text": "."
   },
   {
    "text": " If"
   },
   {
    "text": " a"
   },
   {
    "text": " student"
   },
   {
    "text": " number"
   },
   {
    "text": " is"
   },
   {
    "text": " used"
   },
   {
    "text": " as"
   },
   {
    "text": " a"
   },
   {
    "text": " foreign"
   },
   {
    "text": " key"
   },
   {
    "text": ","
   },
   {
    "text": " the"
   },
   {
    "text": " database"
   },
   {
    "text": " will"
   },
   {
    "text": " refuse"
   },
   {
    "text": " an"
   },
   {
    "text": " enrol"
   },
   {
    "text": "ment"
   },
   {
    "text": " for"
   },
   {
    "text": " a"
   },
   {
    "text": " student"
   },
   {
    "text": " who"
   },
   {
    "text": " does"
   },
   {
    "text": " not"
   },
   {
    "text": " exist"
   },
   {
    "text": ","
   },
   {
    "text": " maintaining"
   },
   {
    "text": " data"
   },
   {
    "text": " integrity"
   },
   {
    "text": "."
   },
   {
    "checked": [
     {
      "text": "A foreign key in a relational database keeps data consistent by enforcing referential integrity. ",
      "source": 1,
      "ok": true
     },
     {
      "text": "This rule ensures that the data in the foreign key column matches the primary key values in the referenced table. ",
      "source": 1,
      "ok": true
     },
     {
      "text": "If a student number is used as a foreign key, the database will refuse an enrolment for a student who does not exist, maintaining data integrity.",
      "source": 1,
      "ok": true
     }
    ]
   }
  ],
  "How do I model a many-to-many relationship?": [
   {
    "sources": [
     {
      "document_id": 1,
      "page": 1,
      "text": "who does not exist. This rule is called referential integrity. A many-to-many relationship needs a third table, often called a junction table. Students and courses are linked by an enrolments table that holds one student id and one course id per row.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     },
     {
      "document_id": 1,
      "page": 1,
      "text": "Database Systems: sample notes Week 1: Keys and relationships A relational database stores data in tables. Each row is one record and each column is one attribute. A primary key is a column, or a set of columns, that identifies each row uniquely. It cannot be null and it should not change over time. A student number is a better primary key than a name, because two students can share a name. A foreign key is a column that refers to the primary key of another table. It keeps the data consistent: the database will refuse an enrolment for a student who does not exist. This rule is called referential integrity. A many-to-many relationship needs a third table, often called a junction table.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     },
     {
      "document_id": 1,
      "page": 4,
      "text": "Week 4: Indexes An index is a separate, sorted structure that lets the database find rows without reading the whole table. Most databases use a B-tree, which needs only a few steps even for millions of rows. Indexes speed up searching, sorting, and joining, but they have a cost. Each insert, update, or delete must also update every index on the table, and each index takes disk space. Good candidates are columns that appear often in WHERE and JOIN conditions and that have many different values. A column with only two possible values, such as yes or no, usually gains little. A composite index covers several columns. Order matters: an index on (surname, first name) helps a search by surname, but not a search by first name alone.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     },
     {
      "document_id": 1,
      "page": 2,
      "text": "column depends on another non-key column. If a table stores both postcode and city, the city depends on the postcode, so it belongs in its own table. Denormalisation means duplicating some data on purpose to make reads faster. It is a trade-off, because every copy has to be kept up to date.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     }
    ]
   },
   {
    "text": "To"
   },
   {
    "text": " model"
   },
   {
    "text": " a"
   },
   {
    "text": " many"
   },
   {
    "text": "-to"
   },
   {
    "text": "-many"
   },
   {
    "text": " relationship"
   },
   {
    "text": ","
   },
   {
    "text": " you"
   },
   {
    "text": " need"
   },
   {
    "text": " a"
   },
   {
    "text": " third"
   },
   {
    "text": " table"
   },
   {
    "text": " called"
   },
   {
    "text": " a"
   },
   {
    "text": " junction"
   },
   {
    "text": " table"
   },
   {
    "text": "."
   },
   {
    "text": " This"
   },
   {
    "text": " table"
   },
   {
    "text": " holds"
   },
   {
    "text": " one"
   },
   {
    "text": " student"
   },
   {
    "text": " ID"
   },
   {
    "text": " and"
   },
   {
    "text": " one"
   },
   {
    "text": " course"
   },
   {
    "text": " ID"
   },
   {
    "text": " per"
   },
   {
    "text": " row"
   },
   {
    "text": ","
   },
   {
    "text": " linking"
   },
   {
    "text": " students"
   },
   {
    "text": " and"
   },
   {
    "text": " courses"
   },
   {
    "text": " together"
   },
   {
    "text": "."
   },
   {
    "checked": [
     {
      "text": "To model a many-to-many relationship, you need a third table called a junction table. ",
      "source": 1,
      "ok": true
     },
     {
      "text": "This table holds one student ID and one course ID per row, linking students and courses together.",
      "source": 1,
      "ok": true
     }
    ]
   }
  ],
  "What does first normal form require?": [
   {
    "sources": [
     {
      "document_id": 1,
      "page": 2,
      "text": "Week 2: Normalisation Normalisation organises tables so that each fact is stored once. Storing a fact twice wastes space and, worse, lets the two copies disagree. These problems are called update, insertion, and deletion anomalies. First normal form (1NF): every cell holds a single value, and there are no repeating groups. A cell containing three phone numbers breaks 1NF. Second normal form (2NF): the table is in 1NF and every non-key column depends on the whole primary key, not just part of it. This only matters when the key has more than one column. Third normal form (3NF): the table is in 2NF and no non-key column depends on another non-key column. If a table stores both postcode and city, the city depends on the postcode, so it belongs in its own table.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     },
     {
      "document_id": 1,
      "page": 4,
      "text": "Week 4: Indexes An index is a separate, sorted structure that lets the database find rows without reading the whole table. Most databases use a B-tree, which needs only a few steps even for millions of rows. Indexes speed up searching, sorting, and joining, but they have a cost. Each insert, update, or delete must also update every index on the table, and each index takes disk space. Good candidates are columns that appear often in WHERE and JOIN conditions and that have many different values. A column with only two possible values, such as yes or no, usually gains little. A composite index covers several columns. Order matters: an index on (surname, first name) helps a search by surname, but not a search by first name alone.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     },
     {
      "document_id": 1,
      "page": 1,
      "text": "who does not exist. This rule is called referential integrity. A many-to-many relationship needs a third table, often called a junction table. Students and courses are linked by an enrolments table that holds one student id and one course id per row.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     },
     {
      "document_id": 1,
      "page": 2,
      "text": "column depends on another non-key column. If a table stores both postcode and city, the city depends on the postcode, so it belongs in its own table. Denormalisation means duplicating some data on purpose to make reads faster. It is a trade-off, because every copy has to be kept up to date.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     }
    ]
   },
   {
    "text": "First"
   },
   {
    "text": " normal"
   },
   {
    "text": " form"
   },
   {
    "text": " ("
   },
   {
    "text": "1"
   },
   {
    "text": "NF"
   },
   {
    "text": ")"
   },
   {
    "text": " requires"
   },
   {
    "text": " that"
   },
   {
    "text": " every"
   },
   {
    "text": " cell"
   },
   {
    "text": " holds"
   },
   {
    "text": " a"
   },
   {
    "text": " single"
   },
   {
    "text": " value"
   },
   {
    "text": ","
   },
   {
    "text": " and"
   },
   {
    "text": " there"
   },
   {
    "text": " are"
   },
   {
    "text": " no"
   },
   {
    "text": " repeating"
   },
   {
    "text": " groups"
   },
   {
    "text": "."
   },
   {
    "checked": [
     {
      "text": "First normal form (1NF) requires that every cell holds a single value, and there are no repeating groups.",
      "source": 1,
      "ok": true
     }
    ]
   }
  ],
  "What is a deadlock and how can I avoid it?": [
   {
    "sources": [
     {
      "document_id": 1,
      "page": 3,
      "text": "Week 3: Transactions A transaction is a group of operations that succeed or fail together. The classic example is a bank transfer: the money must leave one account and arrive in the other, or neither step should happen. The ACID properties describe what a transaction guarantees. Atomicity: all of it happens or none of it does. Consistency: the rules of the database still hold afterwards. Isolation: transactions running at the same time do not see each other’s unfinished work. Durability: once committed, the result survives a crash. A deadlock happens when two transactions each hold a lock that the other one needs. Neither can continue, so the database cancels one of them. Taking locks in the same order every time is a simple way to avoid deadlocks.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     },
     {
      "document_id": 1,
      "page": 1,
      "text": "who does not exist. This rule is called referential integrity. A many-to-many relationship needs a third table, often called a junction table. Students and courses are linked by an enrolments table that holds one student id and one course id per row.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     },
     {
      "document_id": 1,
      "page": 4,
      "text": "Week 4: Indexes An index is a separate, sorted structure that lets the database find rows without reading the whole table. Most databases use a B-tree, which needs only a few steps even for millions of rows. Indexes speed up searching, sorting, and joining, but they have a cost. Each insert, update, or delete must also update every index on the table, and each index takes disk space. Good candidates are columns that appear often in WHERE and JOIN conditions and that have many different values. A column with only two possible values, such as yes or no, usually gains little. A composite index covers several columns. Order matters: an index on (surname, first name) helps a search by surname, but not a search by first name alone.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     },
     {
      "document_id": 1,
      "page": 2,
      "text": "column depends on another non-key column. If a table stores both postcode and city, the city depends on the postcode, so it belongs in its own table. Denormalisation means duplicating some data on purpose to make reads faster. It is a trade-off, because every copy has to be kept up to date.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     }
    ]
   },
   {
    "text": "A"
   },
   {
    "text": " deadlock"
   },
   {
    "text": " occurs"
   },
   {
    "text": " when"
   },
   {
    "text": " two"
   },
   {
    "text": " or"
   },
   {
    "text": " more"
   },
   {
    "text": " transactions"
   },
   {
    "text": " each"
   },
   {
    "text": " hold"
   },
   {
    "text": " a"
   },
   {
    "text": " lock"
   },
   {
    "text": " that"
   },
   {
    "text": " the"
   },
   {
    "text": " other"
   },
   {
    "text": " needs"
   },
   {
    "text": ","
   },
   {
    "text": " and"
   },
   {
    "text": " neither"
   },
   {
    "text": " can"
   },
   {
    "text": " continue"
   },
   {
    "text": "."
   },
   {
    "text": " To"
   },
   {
    "text": " avoid"
   },
   {
    "text": " dead"
   },
   {
    "text": "locks"
   },
   {
    "text": ","
   },
   {
    "text": " it"
   },
   {
    "text": " is"
   },
   {
    "text": " important"
   },
   {
    "text": " to"
   },
   {
    "text": " ensure"
   },
   {
    "text": " that"
   },
   {
    "text": " transactions"
   },
   {
    "text": " run"
   },
   {
    "text": " in"
   },
   {
    "text": " a"
   },
   {
    "text": " consistent"
   },
   {
    "text": " order"
   },
   {
    "text": ","
   },
   {
    "text": " such"
   },
   {
    "text": " as"
   },
   {
    "text": " by"
   },
   {
    "text": " using"
   },
   {
    "text": " a"
   },
   {
    "text": " locking"
   },
   {
    "text": " mechanism"
   },
   {
    "text": " that"
   },
   {
    "text": " guarantees"
   },
   {
    "text": " that"
   },
   {
    "text": " each"
   },
   {
    "text": " transaction"
   },
   {
    "text": " locks"
   },
   {
    "text": " the"
   },
   {
    "text": " same"
   },
   {
    "text": " set"
   },
   {
    "text": " of"
   },
   {
    "text": " rows"
   },
   {
    "text": " in"
   },
   {
    "text": " the"
   },
   {
    "text": " same"
   },
   {
    "text": " order"
   },
   {
    "text": "."
   },
   {
    "text": " Additionally"
   },
   {
    "text": ","
   },
   {
    "text": " it"
   },
   {
    "text": " is"
   },
   {
    "text": " recommended"
   },
   {
    "text": " to"
   },
   {
    "text": " design"
   },
   {
    "text": " the"
   },
   {
    "text": " database"
   },
   {
    "text": " schema"
   },
   {
    "text": " to"
   },
   {
    "text": " minimize"
   },
   {
    "text": " the"
   },
   {
    "text": " number"
   },
   {
    "text": " of"
   },
   {
    "text": " locks"
   },
   {
    "text": " required"
   },
   {
    "text": " and"
   },
   {
    "text": " to"
   },
   {
    "text": " use"
   },
   {
    "text": " indexes"
   },
   {
    "text": " to"
   },
   {
    "text": " speed"
   },
   {
    "text": " up"
   },
   {
    "text": " search"
   },
   {
    "text": " and"
   },
   {
    "text": " join"
   },
   {
    "text": " operations"
   },
   {
    "text": "."
   },
   {
    "checked": [
     {
      "text": "A deadlock occurs when two or more transactions each hold a lock that the other needs, and neither can continue. ",
      "source": 1,
      "ok": true
     },
     {
      "text": "To avoid deadlocks, it is important to ensure that transactions run in a consistent order, such as by using a locking mechanism that guarantees that each transaction locks the same set of rows in the same order. ",
      "source": null,
      "ok": false
     },
     {
      "text": "Additionally, it is recommended to design the database schema to minimize the number of locks required and to use indexes to speed up search and join operations.",
      "source": null,
      "ok": false
     }
    ]
   }
  ],
  "What are the costs of adding an index?": [
   {
    "sources": [
     {
      "document_id": 1,
      "page": 4,
      "text": "Week 4: Indexes An index is a separate, sorted structure that lets the database find rows without reading the whole table. Most databases use a B-tree, which needs only a few steps even for millions of rows. Indexes speed up searching, sorting, and joining, but they have a cost. Each insert, update, or delete must also update every index on the table, and each index takes disk space. Good candidates are columns that appear often in WHERE and JOIN conditions and that have many different values. A column with only two possible values, such as yes or no, usually gains little. A composite index covers several columns. Order matters: an index on (surname, first name) helps a search by surname, but not a search by first name alone.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     },
     {
      "document_id": 1,
      "page": 2,
      "text": "column depends on another non-key column. If a table stores both postcode and city, the city depends on the postcode, so it belongs in its own table. Denormalisation means duplicating some data on purpose to make reads faster. It is a trade-off, because every copy has to be kept up to date.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     },
     {
      "document_id": 1,
      "page": 1,
      "text": "Database Systems: sample notes Week 1: Keys and relationships A relational database stores data in tables. Each row is one record and each column is one attribute. A primary key is a column, or a set of columns, that identifies each row uniquely. It cannot be null and it should not change over time. A student number is a better primary key than a name, because two students can share a name. A foreign key is a column that refers to the primary key of another table. It keeps the data consistent: the database will refuse an enrolment for a student who does not exist. This rule is called referential integrity. A many-to-many relationship needs a third table, often called a junction table.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     },
     {
      "document_id": 1,
      "page": 1,
      "text": "who does not exist. This rule is called referential integrity. A many-to-many relationship needs a third table, often called a junction table. Students and courses are linked by an enrolments table that holds one student id and one course id per row.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     }
    ]
   },
   {
    "text": "Adding"
   },
   {
    "text": " an"
   },
   {
    "text": " index"
   },
   {
    "text": " in"
   },
   {
    "text": " a"
   },
   {
    "text": " database"
   },
   {
    "text": " increases"
   },
   {
    "text": " the"
   },
   {
    "text": " cost"
   },
   {
    "text": " of"
   },
   {
    "text": " insert"
   },
   {
    "text": ","
   },
   {
    "text": " update"
   },
   {
    "text": ","
   },
   {
    "text": " and"
   },
   {
    "text": " delete"
   },
   {
    "text": " operations"
   },
   {
    "text": "."
   },
   {
    "text": " Each"
   },
   {
    "text": " operation"
   },
   {
    "text": " must"
   },
   {
    "text": " update"
   },
   {
    "text": " every"
   },
   {
    "text": " index"
   },
   {
    "text": " on"
   },
   {
    "text": " the"
   },
   {
    "text": " table"
   },
   {
    "text": ","
   },
   {
    "text": " and"
   },
   {
    "text": " each"
   },
   {
    "text": " index"
   },
   {
    "text": " takes"
   },
   {
    "text": " disk"
   },
   {
    "text": " space"
   },
   {
    "text": "."
   },
   {
    "checked": [
     {
      "text": "Adding an index in a database increases the cost of insert, update, and delete operations. ",
      "source": 1,
      "ok": true
     },
     {
      "text": "Each operation must update every index on the table, and each index takes disk space.",
      "source": 1,
      "ok": true
     }
    ]
   }
  ],
  "What is denormalisation?": [
   {
    "sources": [
     {
      "document_id": 1,
      "page": 2,
      "text": "column depends on another non-key column. If a table stores both postcode and city, the city depends on the postcode, so it belongs in its own table. Denormalisation means duplicating some data on purpose to make reads faster. It is a trade-off, because every copy has to be kept up to date.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     },
     {
      "document_id": 1,
      "page": 2,
      "text": "Week 2: Normalisation Normalisation organises tables so that each fact is stored once. Storing a fact twice wastes space and, worse, lets the two copies disagree. These problems are called update, insertion, and deletion anomalies. First normal form (1NF): every cell holds a single value, and there are no repeating groups. A cell containing three phone numbers breaks 1NF. Second normal form (2NF): the table is in 1NF and every non-key column depends on the whole primary key, not just part of it. This only matters when the key has more than one column. Third normal form (3NF): the table is in 2NF and no non-key column depends on another non-key column. If a table stores both postcode and city, the city depends on the postcode, so it belongs in its own table.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     },
     {
      "document_id": 1,
      "page": 3,
      "text": "Week 3: Transactions A transaction is a group of operations that succeed or fail together. The classic example is a bank transfer: the money must leave one account and arrive in the other, or neither step should happen. The ACID properties describe what a transaction guarantees. Atomicity: all of it happens or none of it does. Consistency: the rules of the database still hold afterwards. Isolation: transactions running at the same time do not see each other’s unfinished work. Durability: once committed, the result survives a crash. A deadlock happens when two transactions each hold a lock that the other one needs. Neither can continue, so the database cancels one of them. Taking locks in the same order every time is a simple way to avoid deadlocks.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     },
     {
      "document_id": 1,
      "page": 4,
      "text": "Week 4: Indexes An index is a separate, sorted structure that lets the database find rows without reading the whole table. Most databases use a B-tree, which needs only a few steps even for millions of rows. Indexes speed up searching, sorting, and joining, but they have a cost. Each insert, update, or delete must also update every index on the table, and each index takes disk space. Good candidates are columns that appear often in WHERE and JOIN conditions and that have many different values. A column with only two possible values, such as yes or no, usually gains little. A composite index covers several columns. Order matters: an index on (surname, first name) helps a search by surname, but not a search by first name alone.",
      "name": "database-notes.pdf",
      "kind": "pdf"
     }
    ]
   },
   {
    "text": "Den"
   },
   {
    "text": "ormal"
   },
   {
    "text": "isation"
   },
   {
    "text": " is"
   },
   {
    "text": " the"
   },
   {
    "text": " practice"
   },
   {
    "text": " of"
   },
   {
    "text": " duplic"
   },
   {
    "text": "ating"
   },
   {
    "text": " data"
   },
   {
    "text": " on"
   },
   {
    "text": " purpose"
   },
   {
    "text": " to"
   },
   {
    "text": " make"
   },
   {
    "text": " reads"
   },
   {
    "text": " faster"
   },
   {
    "text": "."
   },
   {
    "text": " It"
   },
   {
    "text": " is"
   },
   {
    "text": " a"
   },
   {
    "text": " trade"
   },
   {
    "text": "-off"
   },
   {
    "text": ","
   },
   {
    "text": " because"
   },
   {
    "text": " every"
   },
   {
    "text": " copy"
   },
   {
    "text": " has"
   },
   {
    "text": " to"
   },
   {
    "text": " be"
   },
   {
    "text": " kept"
   },
   {
    "text": " up"
   },
   {
    "text": " to"
   },
   {
    "text": " date"
   },
   {
    "text": "."
   },
   {
    "checked": [
     {
      "text": "Denormalisation is the practice of duplicating data on purpose to make reads faster. ",
      "source": 1,
      "ok": true
     },
     {
      "text": "It is a trade-off, because every copy has to be kept up to date.",
      "source": 1,
      "ok": true
     }
    ]
   }
  ],
  "What is photosynthesis?": [
   {
    "sources": []
   },
   {
    "text": "I couldn't find that in your notes. Try different words, or add the notes that cover it."
   }
  ]
 }
};
