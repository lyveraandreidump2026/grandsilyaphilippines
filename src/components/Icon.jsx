import ArchitectureRounded from "@mui/icons-material/ArchitectureRounded";
import ArrowBackRounded from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import CalendarTodayRounded from "@mui/icons-material/CalendarTodayRounded";
import CallRounded from "@mui/icons-material/CallRounded";
import ChairAltRounded from "@mui/icons-material/ChairAltRounded";
import ChevronLeftRounded from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRounded from "@mui/icons-material/ChevronRightRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import FormatQuoteRounded from "@mui/icons-material/FormatQuoteRounded";
import HelpOutlineRounded from "@mui/icons-material/HelpOutlineRounded";
import HomeRounded from "@mui/icons-material/HomeRounded";
import LocalShippingRounded from "@mui/icons-material/LocalShippingRounded";
import MailOutlineRounded from "@mui/icons-material/MailOutlineRounded";
import MenuRounded from "@mui/icons-material/MenuRounded";
import PlaceRounded from "@mui/icons-material/PlaceRounded";
import ScheduleRounded from "@mui/icons-material/ScheduleRounded";
import StarRounded from "@mui/icons-material/StarRounded";
import StorefrontRounded from "@mui/icons-material/StorefrontRounded";
import SupportAgentRounded from "@mui/icons-material/SupportAgentRounded";
import VerifiedRounded from "@mui/icons-material/VerifiedRounded";

const ICONS = {
  architecture: ArchitectureRounded,
  arrow_back: ArrowBackRounded,
  arrow_forward: ArrowForwardRounded,
  calendar_today: CalendarTodayRounded,
  call: CallRounded,
  chair: ChairAltRounded,
  chevron_left: ChevronLeftRounded,
  chevron_right: ChevronRightRounded,
  close: CloseRounded,
  format_quote: FormatQuoteRounded,
  home: HomeRounded,
  local_shipping: LocalShippingRounded,
  mail: MailOutlineRounded,
  menu: MenuRounded,
  location_on: PlaceRounded,
  schedule: ScheduleRounded,
  star: StarRounded,
  storefront: StorefrontRounded,
  support_agent: SupportAgentRounded,
  verified: VerifiedRounded,
};

export default function Icon({ name, className = "" }) {
  const MaterialIcon = ICONS[name] ?? HelpOutlineRounded;
  return (
    <MaterialIcon
      aria-hidden="true"
      className={`inline-block shrink-0 align-middle ${className}`}
      fontSize="inherit"
    />
  );
}
