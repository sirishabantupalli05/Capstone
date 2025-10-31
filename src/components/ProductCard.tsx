import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Package } from "lucide-react";

interface ProductCardProps {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: string;
  unit: string;
  location: string;
  imageUrl?: string;
}

export const ProductCard = ({
  id,
  name,
  category,
  price,
  quantity,
  unit,
  location,
  imageUrl,
}: ProductCardProps) => {
  return (
    <Link to={`/product/${id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full">
        <div className="aspect-video bg-muted relative overflow-hidden">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Package className="h-16 w-16 text-muted-foreground" />
            </div>
          )}
          <Badge className="absolute top-2 right-2">{category}</Badge>
        </div>
        
        <CardContent className="pt-4">
          <h3 className="font-semibold text-lg mb-2">{name}</h3>
          <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
            <MapPin className="h-4 w-4" />
            <span>{location}</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-primary">₹{price}</span>
            <span className="text-sm text-muted-foreground">per {unit}</span>
          </div>
        </CardContent>
        
        <CardFooter className="text-sm text-muted-foreground">
          Available: {quantity}
        </CardFooter>
      </Card>
    </Link>
  );
};
