export default function Payments() {
  return (
    <div className="p-4 sm:p-6">
      <h3 className="text-lg tracking-tight font-bold text-zinc-900 mb-4">
        Scheduled Payments
      </h3>

      <div className="overflow-x-auto bg-white rounded-xl shadow-sm">
        <table className="min-w-full divide-y divide-zinc-200">
          {/* head */}
          <thead className="bg-zinc-50">
            <tr>
              <th
                scope="col"
                className="px-4 font-medium text-left text-xs p-3 text-zinc-500 uppercase"
              >
                Pay
              </th>
              <th
                scope="col"
                className="px-4 font-medium text-left text-xs p-3 text-zinc-500 uppercase tracking-wider"
              >
                Amount
              </th>
              <th
                scope="col"
                className="px-4 font-medium text-left text-xs p-3 text-zinc-500 uppercase tracking-wider"
              >
                Date
              </th>
              <th
                scope="col"
                className="px-4 font-medium text-left text-xs p-3 text-zinc-500 uppercase tracking-wider"
              >
                Status
              </th>
            </tr>
          </thead>

          {/* body */}
          <tbody className="divide-zinc-200 divide-y">
            <tr>
              <td className="p-4 whitespace-nowrap text-sm font-medium text-zinc-900">
                <div className="flex items-center space-x-2">
                  <div className="size-7 bg-zinc-200 center-item rounded-full text-zinc-500 overflow-clip">
                    <img src="/user-6.png" alt="profile-img" />
                  </div>
                    <span>Loan Payment</span>
                </div>
              </td>

              <td className="p-4 whitespace-nowrap text-sm font-medium text-zinc-600">
                -$350.00
              </td>
              <td className="p-4 whitespace-nowrap text-sm font-medium text-zinc-600">
                Today, 15:00
              </td>
              <td className="p-4 whitespace-nowrap text-sm font-medium">
                <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 py-1 px-3 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  <span>Approved</span>
                </div>
              </td>
            </tr>

            <tr>
              <td className="p-4 whitespace-nowrap text-sm font-medium text-zinc-900">
                <div className="flex items-center space-x-2">
                  <div className="size-7 bg-zinc-200 center-item rounded-full text-zinc-500 overflow-clip">
                    <img src="/user-4.png" alt="profile-img" />
                  </div>
                    <span>Home Credit</span>
                </div>
              </td>

              <td className="p-4 whitespace-nowrap text-sm font-medium text-zinc-600">
                -$1,200.00
              </td>
              <td className="p-4 whitespace-nowrap text-sm font-medium text-zinc-600">
                Tomorrow, 10:00
              </td>
              <td className="p-4 whitespace-nowrap text-sm font-medium">
                <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 py-1 px-3 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-red-500"></span>
                  <span>Due</span>
                </div>
              </td>
            </tr>

            <tr>
              <td className="p-4 whitespace-nowrap text-sm font-medium text-zinc-900">
                <div className="flex items-center space-x-2">
                  <div className="size-7 bg-zinc-200 center-item rounded-full text-zinc-500 overflow-clip">
                    <img src="/user-4.png" alt="profile-img" />
                  </div>
                    <span>Student Loan</span>
                </div>
              </td>

              <td className="p-4 whitespace-nowrap text-sm font-medium text-zinc-600">
                -$500.00
              </td>
              <td className="p-4 whitespace-nowrap text-sm font-medium text-zinc-600">
                Friday, 20:00
              </td>
              <td className="p-4 whitespace-nowrap text-sm font-medium">
                <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 py-1 px-3 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                  <span>Pending</span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
