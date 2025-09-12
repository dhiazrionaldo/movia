export default class AreaMasterModel {
  id: number;
  area_name: string;
  area_code: string;
  flight_type: string;
  created_at: string;
  created_by: string;
  modified_at: string;
  modified_by: string;

  constructor(data: {
    id: number;
    area_name: string;
    area_code: string;
    flight_type: string;
    created_at: string;
    created_by: string;
    modified_at: string;
    modified_by: string;
  }) {
    this.id = data.id;
    this.area_code = data.area_code;
    this.area_name = data.area_name;
    this.flight_type= data.flight_type;
    this.created_at = data.created_at;
    this.created_by = data.created_by;
    this.modified_at = data.modified_at;
    this.modified_by = data.modified_by;
  }

  // ✅ Example helper: return formatted created date
  get formattedCreatedAt(): string {
    return this.formatDate(this.created_at);
  }

  // ✅ Example helper: return formatted modified date
  get formattedModifiedAt(): string {
    return this.formatDate(this.modified_at);
  }

  // ✅ Utility method for date formatting
  private formatDate(dateString: string): string {
    if (!dateString) return "";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "";
    const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    return `${String(date.getDate()).padStart(2, "0")} ${
      monthNames[date.getMonth()]
    } ${date.getFullYear()}`;
  }

  // ✅ Static factory to create instance from API
  static fromApi(data: any): AreaMasterModel {
    return new AreaMasterModel({
      id: data.id,
      area_code: data.area_code,
      area_name: data.area_name,
      flight_type: data.flight_type,
      created_at: data.created_at,
      created_by: data.created_by,
      modified_at: data.modified_at,
      modified_by: data.modified_by,
    });
  }

  static fromApiArray(dataArray: any[]): AreaMasterModel[] {
    if (!Array.isArray(dataArray)) return [];
        return dataArray.map((item) => AreaMasterModel.fromApi(item));
  }
}
