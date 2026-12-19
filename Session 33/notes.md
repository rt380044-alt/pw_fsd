## No Sql => Not only Sql
- NoSql. databases are designed to handle a wide variety of data models, including key value, document, columnr, and graph formats.They are often used for lerge sets of distributed data and are know for thier scalability and flexibility
- It has no predefined table structure (schema)

### Example:
- MongoDB: A document=oriented NoSql database that stores data in json-like format.
- Cassandra: A wide:-column store NoSql database designed for handling large amounts of data across many commodity servers.
- Redis: An in-memory key- value store that can be used as a dataase, cache, and message broker.

### characteristics of NoSql Databases:
- Schema-less: NoSql databases do not require a fixed schema, allowing for more flexible data
- Scalability: They are designed to scale out by distributing data across multiple servers.
- Flexibilty: NoSql databases can handle unstructured, semi-structured, structured data.

### Example of Sql Databases:
- id                      name                         age
  1                       Rahul                        25
  2                       Priya                        30

### Example of NoSql Databases:
{
    ```
    ``"id": "1",
    ``"name": "Rahul",
    ``"age": 25
}

### Scaling
- Vertical Sceling: Involvess adding more resources (CPU, RAM) to a single server to handle incressed load. This approach has limitations as there is a maximum capicity for a single machine.
- Horizontal Scaling: Involves adding more servers to distributed the load. This approach is more effeective for handling large amounts of data and traffic, as it allows for better fault tolerance and redundance.

Database -> serer1 --> server2--> server3

### Flexibility
- NoSql databases are designed to handle a wide variety of data models, including key-value, document, columnar, and graph formats. They are often used for large sets of distributed data and are know for thier scalability and flexbility.

## Sql vs NoSql 
- sql - fixed schema, relational, vertical scaling, complex queries, ACID compliance - nosql - dynamic schema, non-relational, horizontal scaling, simple queries, BASE compliance
- nosql - dynamic schema, non - relational, horizontal scaling, simple queries, BASE compliance
- sql - vertical scaling, NoSql - horizontal scaling
- sql - Tables and Rows, NoSql - collection and Document (key-value pairs)
- sql - language is sql, NoSql - language is varied (depends on the database)
- sql - follows ACID properties, NoSql - follows BASE properties

## MongoDB
- MongoDB is a popular NoSql database.
- data storage in JSON-like format (BSON)
{
  "id": "1",
"name": Rahul",
"age": 25
}

## MongoDb Architecture
### Application Layer
- const user = {
  id: "1",
  name: "Rahul",
  age: 25
}
### MongoDB Driver
- The MongoDB driver is a libray that allow application to interact with the MongoDB database.

### MongoDB Server
- The MongoDB server is responsible for storing and manging the data. It handle requests from the appliction layer and performs operation such as reading, writing and updating data.

### storge Engine
- The storage engine is responsible for managing how data is stored on disk. MongoDB supports multiple storge engines, inculuding the default WiredTiger engine, which provides high performance and concurrency.

### Disk and Memory
- MongoDB uses a combination of disk and memory to store data. Frequently accessed data is kept in memory for faster access, while less frequently accessed data is stored on disk.

## Cured operations 
- Creat: Insert new documents into a collection. (adding new data)
- Read: Retrieve docuents from a collection. bassed specified criteria. (fectching data)
- Update: Modify existing documents in a collection. (updating data)
- Delete: Remove documents from a collection. (deleting data)
