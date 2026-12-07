import {
  Camera,
  Users,
  AtSign,
  ShoppingBag,
  X,
  Menu,
  Plus,
  Minus,
  Star,
  Trash2,
  ArrowLeft,
  HelpCircle,
} from "lucide-react";

const Icons = {
  Camera,
  camera: Camera,

  Users,
  users: Users,

  AtSign,
  atSign: AtSign,
  "at-sign": AtSign,

  ShoppingBag,
  shoppingBag: ShoppingBag,
  "shopping-bag": ShoppingBag,

  X,
  x: X,

  Menu,
  menu: Menu,

  Plus,
  plus: Plus,

  Star,
  star: Star,

  Minus,
  minus: Minus,

  Trash2,
  trash2: Trash2,
  "trash-2": Trash2,

  ArrowLeft,
  arrowLeft: ArrowLeft,
  "arrow-left": ArrowLeft,

  HelpCircle,
  helpCircle: HelpCircle,
  "help-circle": HelpCircle,
};

// Generisk ikonkomponent så att vi kan skriva <Icon name="Coffee" />
// Updated the return statement to include aria-hidden and focusable attributes for accessibility
export default function Icon({ name, size = 20, ...props }) {
  const Component = Icons[name] || Icons.HelpCircle;
  return (
    <Component size={size} aria-hidden="true" focusable="false" {...props} />
  );
}
