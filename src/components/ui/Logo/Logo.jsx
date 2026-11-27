import logo from '../../../assets/brand/logo.png';

export default function Logo({ height = 32, className }) {
  return <img src={logo} alt="KromaStack Labs" height={height} width={Math.round((height * 105) / 102)} className={className} />;
}
