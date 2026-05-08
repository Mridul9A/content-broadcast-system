import StatusBadge from "@/components/common/StatusBadge";

export default function ContentTable({
  data,
}) {
  return (
    <div className="overflow-hidden rounded-2xl border bg-white">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="p-4 text-left">
              Title
            </th>

            <th className="p-4 text-left">
              Subject
            </th>

            <th className="p-4 text-left">
              Status
            </th>
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            <tr
              key={item.id}
              className="border-t"
            >
              <td className="p-4">
                {item.title}
              </td>

              <td className="p-4">
                {item.subject}
              </td>

              <td className="p-4">
                <StatusBadge
                  status={item.status}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}