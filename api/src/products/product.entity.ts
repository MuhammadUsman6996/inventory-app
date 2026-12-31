import{
    Column , CreateDateColumn , Entity , Index , PrimaryGeneratedColumn ,

} from 'typeorm';

@Entity('products')
export class Product{
    @PrimaryGeneratedColumn()
    id! : number;
    @Column({unique : true})
    sku!:string

    @Index()
    @Column()
    name! : string;

    @Column('int')
    priceInPence! : number;

    @Column('int',{default : 0})
    stock! : number;

    @CreateDateColumn()
    createdAt! : Date;
}