# Redis

## Redis概念
Redis是一个基于内存中的key-value数据结构存储系统，常用作：数据库、缓存、消息中间件。
被称为结构化的Nosql数据库，非关系型数据库。
>常见的关系型数据库（RDBMS）：Mysql Oracle DB2 SQLServer

>非关系型数据库（NoSql）：`Redis`、Mongo db、MemCached

解释：
	RDBMS建立在关系模型基础上，由多张表相互连接的二维表组成的数据库。
	如果不是表组成的数据库就称之为非关系型数据库

应用场景：
    缓存、任务队列、消息队列、分布式锁

特点：
	基于内存存储，读写性能高
	适合存储热点数据（热点商品、资讯、新闻）
	企业应用广泛

## 数据类型

Redis存储的是`key-value`结构的数据，其中`key`是`字符串`类型,`数据`保存在`value`中，因此Redis的数据类型实际上是指value的数据类型
|数据类型|描述|特点|
|:--:|:--:|:--:|
|String|普通字符串(常用)||
|hash|哈希表|是一个String类型的field和value的映射表，适合存储对象|
|list|列表|简单的字符串列表，按照插入顺序排序,可以有重复元素|
|set|无序集合|String类型的无序集合，集合成员唯一，不能重复|
|sorted set / zset|有序集合，没有重复元素|与Set相似，但每个元素都会关联一个double类型的分数|

下面是存储结构示意图：
![Redis数据结构](/images/backend/RedisDataType.png)

## 常用命令

1. String操作命令

|命令|说明|
|:--:|:--:|
|SET key value|设置指定key的值|
|GET key|获取指定key的值|
|SETEX key seconds value|设置key的值，并且key的过期时间设为seconds秒|
|SETNX key value|只有在key不存在时设置key的值，如果存在不进行任何操作|

2. hash操作命令

|命令|说明|
|:--:|:--:|
|HSET key field value|将key中的字段field的值设为value|
|HGET key field|获取存储在哈希表中指定字段的值|
|HDEL key field|删除存储在哈希表中的指定字段|
|HKEYS key|获取哈希表中所有字段|
|HVALS key|获取哈希表中所有值|
|HGETALL key|获取在哈希表中指定key的所有字段和值|

3. List列表操作命令

|命令|说明|
|:--:|:--:|
|LPUSH key value1 [value2]|将一个或多个值插入到列表头部|
|LRANGE key start stop|获取列表指定范围内的元素|
|RPOP key|移除并获取列表最后一个元素|
|LLEN key|获取列表长度|
|BRPOP key1 [key2] timeout||



4. set集合操作命令

|命令|说明|
|:--:|:--:|
|SADD key member1 [member2]|向集合添加一个或多个成员|
|SMEMBERS key|返回集合中所有成员|
|SCARD key|获取集合的成员数|
|SINTER key1 [key2]|返回给定所有集合的交集|
|SUNION key1 [key2]|返回所有给定集合的并集|
|SDIFF key1 [key2]|返回给定所有集合的差集|
|SREM key member1 [member2]|移除集合中一个或多个成员|

5. Zset有序集合操作命令

|命令|说明|
|:--:|:--:|
|ZADD key score1 member1 [score2 member2]|向有序集合添加一个或多个成员|
|ZRANGE key start stop [WITHSCORES]|通过索引区间返回有序集合中指定区间内的程序员|
|ZINCRBY key increament member|有序集合中对指定成员的分数加上增量increament|
|ZREM key member [member]|移除有序集合中的一个或多个成员|

6. 通用命令

|命令|说明|
|:--:|:--:|
|KEYS pattern|查找所有符合给定模式(pattern)的key|
|EXISTS key|检查给定key是否存在|
|TYPE key|返回key所存储的值的类型|
|TTL key|返回给定key的剩余生存时间(TTL,time to live)，以秒为单位|
|DEL key|key存在时删除key|

## Java操作Redis
现在项目大多数都是基于`Spring Boot`开发的，Spring 整合了 Redis 的操作方式，提供了`Spring Data Redis`用来简化 Redis 操作。

### 第一步：导坐标、
```xml
<dependency>
	<groupld>org.springframework.boot</groupld>
	<artifactld>spring-boot-starter-data-redis</artifactld>
</dependency>
```

### 第二步：在yml中配置Redis

```yml
redis:
	host: localhost
	port: 6379
	#选择要操作的几号数据库(默认有15个数据库)
	database: 0
	jedis:
		#Redis连接池配置
		oppl:
			max-active: 8 #设置最大连接数
			max-wait: 1ms #连接池最大阻塞等待时间
			max-idle: 4 #连接池中的最大空闲连接
			min-idle: 0 #连接池中的最小空闲连接
```
这里配置了 Redis 的连接信息，包括主机地址、端口号以及要操作的数据库编号。同时，还配置了 Jedis 连接池的参数，以提高连接的复用性和性能。最大连接数、最大阻塞等待时间、最大空闲连接和最小空闲连接的设置可以根据实际应用的需求进行调整。

### 第三步：通过`RedisTemplate`对象操作Redis

Spring Data Redis中提供了一个高度封装的类: `RedisTemplate`，针对`jedis`客户端中大量`api`进行了`归类封装`,将同一类型操作封装为`operation`接口，具体分类如下:

|分类|说明|获取方法|
|:--:|:--:|:--:|
|ValueOperations|简单的K-V操作|opsForValue()|
|SetOperations|set类型数据操作|opsForSet()|
|ZSetOperations|zset类型数据操作|opsForZSet()|
|HashOperations|针对map类型的数据操作|opsForHash()|
|ListOperations|针对List类型的数据操作|opsForList()|

我们在Test测试类中注入`RedisTemplate`对象，并通过这个对象来操作Redis
例如：添加字符串类型 `key`为`name`，`value`为`zhangsan`
```java
@SpringBootTest
@RunWith(SptingRunner.class)
public class Test{
	@Autowired
	private RedisTemplate redisTemplate;

	@Test
	public void testString(){
		//添加字符串name为张三
		redisTemplate.opsForValue().set("name","zhangsan");
	}
}
```
### 自定义序列化方式
由于`RedisTemplate`会默认将`key`序列化存储，如果要修改序列化方式，则需要创建一个配置类
```java
@Configuration
public class RedisConfig extends CachingConfigurerSupport {
	
	@Bean
	public RedisTemplate<Object, Object> redisTemplate(RedisConnectionFactory connectionFactory) {
	
	RedisTemplate<Object, Object> redisTemplate = new RedisTemplate<>();
	
	//默认的Key序列化器为JdkSerializationRedisserializer
	redisTemplate.setKeySerializer(new StringRedisSerializer());
	redisTemplate.setHashkeySerializer(new StringRedisserializer());
	
	redisTemplate.setConnectionFactory(connectionFactory);
	return redisTemplate;
	}
}
```
通过这个配置类，我们可以将`RedisTemplate`的`key`序列化方式修改为`StringRedisSerializer`，这样可以更方便地处理字符串类型的`key`。同时，也可以根据需要修改`value`的序列化方式，以满足不同的数据存储需求。

### 其他操作示例

除了添加字符串类型的数据，我们还可以使用`RedisTemplate`进行其他类型的数据操作。

**添加 Set 类型数据**
```java
@Test
public void testSet() {
    redisTemplate.opsForSet().add("mySet", "value1", "value2", "value3");
}
```
**添加 ZSet 类型数据**
```java
@Test
public void testZSet() {
    redisTemplate.opsForZSet().add("myZSet", "member1", 1.0);
    redisTemplate.opsForZSet().add("myZSet", "member2", 2.0);
}
```
**添加 Hash 类型数据**
```java
@Test
public void testHash() {
    redisTemplate.opsForHash().put("myHash", "field1", "value1");
    redisTemplate.opsForHash().put("myHash", "field2", "value2");
}
```
**添加 List 类型数据**
```java
@Test
public void testList() {
    redisTemplate.opsForList().leftPush("myList", "element1");
    redisTemplate.opsForList().leftPush("myList", "element2");
}
```

### 数据读取操作
我们也可以使用`RedisTemplate`读取存储在 Redis 中的数据。

**读取字符串类型数据**
```java
@Test
public void testGetString() {
    Object value = redisTemplate.opsForValue().get("name");
    System.out.println("Value for key 'name': " + value);
}
```
**读取 Set 类型数据**
```java
@Test
public void testGetSet() {
    Set<Object> setValues = redisTemplate.opsForSet().members("mySet");
    System.out.println("Values in set 'mySet': " + setValues);
}
```
**读取 ZSet 类型数据**
```java
@Test
public void testGetZSet() {
    Set<Object> zSetValues = redisTemplate.opsForZSet().range("myZSet", 0, -1);
    System.out.println("Values in zset 'myZSet': " + zSetValues);
}
```
**读取 Hash 类型数据**
```java
@Test
public void testGetHash() {
    Object hashValue = redisTemplate.opsForHash().get("myHash", "field1");
    System.out.println("Value for field 'field1' in hash 'myHash': " + hashValue);
}
```
**读取 List 类型数据**
```java
@Test
public void testGetList() {
    List<Object> listValues = redisTemplate.opsForList().range("myList", 0, -1);
    System.out.println("Values in list 'myList': " + listValues);
}
```
通过这些操作示例，我们可以看到`RedisTemplate`提供了丰富的方法来操作不同类型的数据，使得在 Java 应用中使用 Redis 变得更加方便和高效。同时，根据实际需求，我们还可以进一步扩展和定制`RedisTemplate`的功能，以满足复杂的业务场景。