declare module "*.css";
declare module "*.module.css" {
	const styles: Record<string, string>;
	export default styles;
}
declare module "*.woff2?url" {
	const url: string;
	export default url;
}
