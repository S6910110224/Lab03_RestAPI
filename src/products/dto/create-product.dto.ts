import { IsInt, IsNotEmpty, IsString, MaxLength, Min ,IsNumber, IsOptional} from "class-validator";

export class CreateProductDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(255)
    name: string;

    @IsNumber({ maxDecimalPlaces: 2 })
    @Min(0)
    price: number;

    @IsInt()
    @Min(0,{message:"ข้อมูลของต้องไม่ติดลบ"})
    stock: number;

    @IsOptional()
    @IsInt()
    categoryId?: number;
}